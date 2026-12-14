param([string]$VoiceName = 'Microsoft Zira')
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech
$quizRoot = Split-Path -Parent $PSScriptRoot
$voiceFolder = Join-Path $quizRoot 'assets\voices'
[IO.Directory]::CreateDirectory($voiceFolder) | Out-Null
$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
function Get-QuizWaveDuration([string]$FilePath) {
    $bytes = [IO.File]::ReadAllBytes($FilePath)
    $bytesPerSecond = 0; $dataLength = 0
    for ($at = 12; $at + 8 -le $bytes.Length;) {
        $chunk = [Text.Encoding]::ASCII.GetString($bytes, $at, 4)
        $length = [BitConverter]::ToUInt32($bytes, $at + 4)
        $start = $at + 8
        if ($chunk -eq 'fmt ') { $bytesPerSecond = [BitConverter]::ToUInt32($bytes, $start + 8) }
        if ($chunk -eq 'data') { $dataLength = $length }
        $at = $start + $length + ($length % 2)
    }
    if (!$bytesPerSecond -or !$dataLength) { throw "File WAV khong hop le: $FilePath" }
    return $dataLength / $bytesPerSecond
}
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
    $entries = [Collections.Generic.List[object]]::new()
    $previousEntries = @{}
    $manifestPath = Join-Path $quizRoot 'data\voice-manifest.json'
    if (Test-Path -LiteralPath $manifestPath) {
        $previous = [IO.File]::ReadAllText($manifestPath) | ConvertFrom-Json
        if ($previous.voice -eq $voice.VoiceInfo.Name) { foreach ($entry in $previous.entries) { $previousEntries[$entry.id] = $entry } }
    }
    $generated = 0; $reused = 0
    for ($index = 0; $index -le $questions.Count; $index++) {
        if ($index -eq $questions.Count) { $id = 'preview'; $text = 'She goes to school every day.' }
        else {
            $id = 'grammar-{0:000}' -f ($index + 1)
            $text = $questions[$index].sentence.Replace('____', $questions[$index].answer)
        }
        $file = Join-Path $voiceFolder ($id + '.wav')
        $rate = 0
        if ($previousEntries.ContainsKey($id) -and $previousEntries[$id].text -ceq $text -and (Test-Path -LiteralPath $file)) {
            $duration = Get-QuizWaveDuration $file
            $rate = [int]$previousEntries[$id].rate
            $reused++
        } else {
            for ($rate = 0; $rate -le 4; $rate++) {
                $synth.Rate = $rate
                $synth.SetOutputToWaveFile($file, $format)
                $synth.Speak($text)
                $synth.SetOutputToNull()
                $duration = Get-QuizWaveDuration $file
                if ($duration -le 5.6) { break }
            }
            $generated++
        }
        if ($duration -gt 5.6) { throw "$id doc qua dai ($duration giay). Hay rut gon cau hoi." }
        $entries.Add([ordered]@{ id = $id; text = $text; file = "$id.wav"; rate = $rate; duration = [Math]::Round($duration, 3) })
        if (($index + 1) % 100 -eq 0) { Write-Output "Giong doc: $($index + 1)/$($questions.Count + 1)" }
    }
    $manifest = [ordered]@{ voice = $voice.VoiceInfo.Name; sampleRate = 22050; entries = $entries }
    [IO.File]::WriteAllText((Join-Path $quizRoot 'data\voice-manifest.json'), ($manifest | ConvertTo-Json -Depth 5), [Text.UTF8Encoding]::new($false))
    Write-Output "Da san sang $($entries.Count) file giong doc: $($voice.VoiceInfo.Name). Tao moi $generated, dung lai $reused."
} finally { $synth.Dispose() }
