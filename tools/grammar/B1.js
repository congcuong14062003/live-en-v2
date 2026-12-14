'use strict';
module.exports = g => {
  g('Hiện tại hoàn thành: quá khứ phân từ', 'seen|see|saw|seeing', 'Hiện tại hoàn thành dùng have/has + V3; V3 của see là seen.',
    'Have you ever ____ {0}?|She has never ____ {0}.|We have already ____ {0}.',
    'a wild elephant|a solar eclipse|a live volcano|the Northern Lights|a blue whale');
  g('Since với mốc bắt đầu', 'since|for|during|at', 'Since đi với mốc bắt đầu của hành động kéo dài đến hiện tại.',
    'She has worked here ____ {0}.|We have lived here ____ {0}.|He has been a teacher ____ {0}.',
    '2018|last January|the start of this year|last summer|March');
  g('For với khoảng thời gian', 'for|since|at|on', 'For đi với một khoảng thời gian trong thì hiện tại hoàn thành.',
    'We have been here ____ {0}.|She has studied English ____ {0}.|He has worked here ____ {0}.',
    'three years|six months|two weeks|ten days|four hours');
  g('Yet trong câu phủ định hoàn thành', 'yet|already|ever|still', 'Yet thường đứng cuối câu phủ định ở thì hiện tại hoàn thành.',
    'I have not read {0} ____.|She has not checked {0} ____.|We have not discussed {0} ____.',
    'the final report|the new proposal|the latest article|the travel plan|the revised document');
  g('Quá khứ tiếp diễn với was', 'was|were|be|am', 'Quá khứ tiếp diễn với I/he/she: was + V-ing.',
    'At nine last night, I ____ {0}.|She ____ {0} when the phone rang.|He ____ {0} at six yesterday.',
    'cooking dinner|watching a film|reading a novel|doing homework|cleaning the kitchen');
  g('Quá khứ hoàn thành với had', 'had|has|having|have', 'Had + V3 diễn tả hành động xảy ra trước một mốc/hành động khác trong quá khứ.',
    'By noon yesterday, she ____ finished {0}.|By then, he ____ already completed {0}.|By Monday, I ____ already submitted {0}.',
    'the assignment|the report|the project|the application|the research paper');
  g('Điều kiện loại 0', 'melts|melt|melting|to melt', 'Điều kiện loại 0 nêu quy luật: if + hiện tại đơn, hiện tại đơn.',
    'If you heat {0}, it ____.|If {0} gets hot enough, it ____.|If you leave {0} in the sun, it ____.',
    'ice|butter|chocolate|snow|ice cream');
  g('Điều kiện loại 1 với will', 'will|had|has|was', 'Điều kiện có thể xảy ra: If + hiện tại đơn, will + động từ nguyên mẫu.',
    'If it rains, we ____ cancel {0}.|If it snows, they ____ postpone {0}.|If the storm gets worse, I ____ cancel {0}.',
    'the picnic|the outdoor lesson|the boat trip|the guided walk|the beach party');
  g('Điều kiện loại 2 với would', 'would|had|have|was', 'Giả định trái hiện tại: If + quá khứ đơn, would + động từ nguyên mẫu.',
    'If I had more time, I ____ learn {0}.|If she had more time, she ____ study {0}.|If we had more time, we ____ practise {0}.',
    'French|Japanese|German|Italian|Spanish');
  g('Điều kiện loại 3: would have', 'have|has|had|having', 'Giả định quá khứ: would have + V3 trong mệnh đề kết quả.',
    'If I had worked harder, I would ____ passed {0}.|If she had revised, she would ____ passed {0}.|If we had studied, we would ____ passed {0}.',
    'the final exam|the driving test|the entrance exam|the language test|the practical test');
  g('Bị động hiện tại: made', 'made|make|makes|making', 'Bị động hiện tại: am/is/are + V3; V3 của make là made.',
    'These chairs are ____ from {0}.|This table is ____ from {0}.|Those shelves are ____ from {0}.',
    'recycled wood|bamboo|old wooden doors|solid oak|pine');
  g('Bị động quá khứ: written', 'written|write|wrote|writing', 'Bị động quá khứ: was/were + V3; V3 của write là written.',
    'The letter was ____ by {0}.|This report was ____ by {0}.|The article was ____ by {0}.',
    'a local journalist|our new teacher|an experienced writer|a young researcher|the team leader');
  g('Who làm chủ ngữ quan hệ', 'who|whom|whose|which', 'Who thay cho người và làm chủ ngữ trong mệnh đề quan hệ.',
    'The woman ____ {0} is my aunt.|The man ____ {0} is our neighbour.|The student ____ {0} is in my class.',
    'lives upstairs|works at the bank|teaches French|owns that shop|plays the piano');
  g('Whose chỉ sở hữu trong quan hệ', 'whose|who|whom|which', 'Whose + danh từ chỉ quan hệ sở hữu.',
    'The girl ____ {0} is red is waiting outside.|The boy ____ {0} is red is my cousin.|The woman ____ {0} is red is our guide.',
    'coat|bag|hat|jacket|scarf');
  g('Which thay cho vật', 'which|who|whom|whose', 'Which dùng trong mệnh đề quan hệ để thay cho vật; ở đây nó làm tân ngữ.',
    'The {0} ____ I bought is broken.|The {0} ____ she ordered has arrived.|The {0} ____ we found is new.',
    'camera|laptop|radio|printer|tablet');
  g('Câu hỏi đuôi với are', "aren't|isn't|don't|didn't", 'Mệnh đề khẳng định với are có câu hỏi đuôi phủ định: aren\'t you?',
    'You are {0}, ____ you?|You are still {0}, ____ you?|You are usually {0}, ____ you?',
    'ready to leave|happy with the result|interested in music|worried about the exam|busy on Mondays');
  g('Used to chỉ thói quen cũ', 'walk|walked|walking|walks', 'Used to + V nguyên mẫu diễn tả thói quen trong quá khứ.',
    'I used to ____ to {0}.|She used to ____ to {0} every day.|We used to ____ to {0} after lunch.',
    'the station|the market|the library|the sports centre|the river');
  g('Be used to + V-ing', 'working|work|worked|works', 'Be used to + V-ing nghĩa là đã quen với việc gì.',
    'She is used to ____ {0}.|I am used to ____ {0}.|They are used to ____ {0}.',
    'at night|under pressure|in small teams|from home|with children');
  g('Lùi thì trong lời nói gián tiếp', 'was|were|be|being', 'Lùi am/is thành was trong lời nói gián tiếp về trạng thái quá khứ.',
    'She said that she ____ {0} at that time.|He told us he ____ {0} then.|I said that I ____ {0} at that moment.',
    'very tired|quite busy|at the office|ready to leave|worried about the result');
  g('Động từ trong câu hỏi gián tiếp', 'lives|live|living|to live', 'Câu hỏi gián tiếp giữ trật tự chủ ngữ + động từ; he đi với lives.',
    'Do you know if he ____ {0}?|I wonder whether she ____ {0}.|Can you tell me if he ____ {0}?',
    'near the station|in the city centre|with relatives|above the shop|on this street');
  g('Despite + cụm danh từ', 'Despite|Although|Even though|Because', 'Despite đi trực tiếp với cụm danh từ; although/even though/because cần mệnh đề.',
    '____ {0}, the event continued.|____ {0}, we stayed outside.|____ {0}, they carried on playing.',
    'the heavy rain|the strong wind|the cold weather|the thick fog|the loud noise');
  g('Whether trong câu hỏi tường thuật', 'whether|which|whose|what', 'Whether dùng để tường thuật câu hỏi có/không khi mệnh đề sau đã có đủ tân ngữ.',
    'He asked ____ she had {0}.|She wanted to know ____ I had {0}.|They asked ____ we needed {0}.',
    'the tickets|the keys|the documents|the equipment|the instructions');
  g('Where trong mệnh đề quan hệ nơi chốn', 'where|which|who|whose', 'Where thay cho một nơi chốn và tương đương in/at which trong câu này.',
    'This is the place ____ she {0}.|That is the building ____ he {0}.|Here is the centre ____ our teacher {0}.',
    'works|studies|trains|teaches|does research');
  g('Although + mệnh đề nhượng bộ', 'Although|Despite|In spite of|Because of', 'Although đi với mệnh đề; despite/in spite of/because of cần danh từ hoặc V-ing.',
    '____ {0}, we continued.|____ {0}, she stayed calm.|____ {0}, they did not give up.',
    'the task was difficult|the weather was terrible|the noise was loud|the situation was serious|the journey was long');
  g('Giới từ sau depend', 'on|at|for|from', 'Depend on + danh từ: phụ thuộc vào điều gì.',
    'The decision depends ____ {0}.|Our plan depends ____ {0}.|The outcome depends ____ {0}.',
    'the weather|the budget|the final result|their support|the available time');
  g('Who hỏi chủ ngữ', 'Who|Whom|Where|When', 'Who làm chủ ngữ trong câu hỏi về người; không cần thêm did ở đây.',
    '____ {0}? Tom did.|____ {0}? My sister did.|____ {0}? The manager did.',
    'broke the window|left the door open|called the police|wrote this letter|sent the email');
};
