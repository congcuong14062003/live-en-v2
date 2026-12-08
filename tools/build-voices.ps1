param([string]$VoiceName = 'Microsoft Zira')
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech
$quizRoot = Split-Path -Parent $PSScriptRoot
$voiceFolder = Join-Path $quizRoot 'assets\voices'
[IO.Directory]::CreateDirectory($voiceFolder) | Out-Null
$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
try {
    $installed = @($synth.GetInstalledVoices() | Where-Object { $_.Enabled -and $_.VoiceInfo.Culture.Name -like 'en-*' })
    if (!$installed.Count) { throw 'Can cai mot giong doc tieng Anh trong Windows truoc khi tao am thanh.' }
    $voice = $null
    $candidates = @($installed | Where-Object { $_.VoiceInfo.Name -eq $VoiceName }) + $installed
    foreach ($candidate in $candidates) {
        try { $synth.SelectVoice($candidate.VoiceInfo.Name); $voice = $candidate; break } catch { }
    }
    if (!$voice) { throw 'Khong khoi tao duoc giong doc tieng Anh da cai.' }
    $synth.Rate = 0
    $synth.Volume = 100
    $format = New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(22050, [System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen, [System.Speech.AudioFormat.AudioChannel]::Mono)
    $questions = @(Import-Csv -LiteralPath (Join-Path $quizRoot 'data\questions.tsv') -Delimiter "`t" -Encoding UTF8)
    $entries = @()
    for ($index = 0; $index -le $questions.Count; $index++) {
        if ($index -eq $questions.Count) { $id = 'preview'; $text = 'She goes to school every day.' }
        else {
            $id = 'grammar-{0:000}' -f ($index + 1)
            $text = $questions[$index].sentence.Replace('____', $questions[$index].answer)
        }
        $file = Join-Path $voiceFolder ($id + '.wav')
        $synth.SetOutputToWaveFile($file, $format)
        $synth.Speak($text)
        $synth.SetOutputToNull()
        $entries += [ordered]@{ id = $id; text = $text; file = "$id.wav" }
    }
    $manifest = [ordered]@{ voice = $voice.VoiceInfo.Name; sampleRate = 22050; entries = $entries }
    [IO.File]::WriteAllText((Join-Path $quizRoot 'data\voice-manifest.json'), ($manifest | ConvertTo-Json -Depth 5), [Text.UTF8Encoding]::new($false))
    Write-Output "Da tao $($entries.Count) file giong doc: $($voice.VoiceInfo.Name)."
} finally { $synth.Dispose() }
