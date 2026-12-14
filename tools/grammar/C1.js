'use strict';
module.exports = g => {
  g('Đảo ngữ điều kiện quá khứ với Had', 'Had|Were|Should|Did', 'Had + chủ ngữ + V3 là dạng đảo của If + chủ ngữ + had + V3.',
    '____ I known about {0}, I would have acted.|____ she known about {0}, she would have objected.|____ we known about {0}, we would have waited.',
    'the delay|the risk|the error|the new rule|the price increase');
  g('Đảo ngữ điều kiện với Were', 'Were|Had|Should|Did', 'Were + chủ ngữ + to V là dạng đảo điều kiện giả định ở hiện tại/tương lai.',
    '____ she to accept {0}, we would celebrate.|____ I to accept {0}, I would need support.|____ he to accept {0}, things would change.',
    'the offer|the proposal|the invitation|the position|the challenge');
  g('Đảo ngữ điều kiện với Should', 'Should|Had|Were|Did', 'Should + chủ ngữ + V nguyên mẫu thay cho If trong điều kiện có thể xảy ra.',
    '____ you need {0}, please call.|____ we require {0}, we will contact you.|____ they request {0}, let me know.',
    'more details|further guidance|additional support|extra time|legal advice');
  g('Đảo ngữ Never với hiện tại hoàn thành', 'have|do|am|was', 'Never đứng đầu câu làm đảo trợ động từ: Never have I seen...',
    'Never ____ I seen {0}.|Never ____ I encountered {0}.|Never ____ I witnessed {0}.',
    'such a scene|such confusion|such enthusiasm|such courage|such chaos');
  g('Đảo ngữ Only after', 'did|had|was|has', 'Only after đầu câu làm đảo trợ động từ ở mệnh đề chính: did + chủ ngữ + V.',
    'Only after reading {0} ____ she understand the truth.|Only after checking {0} ____ we understand the problem.|Only after seeing {0} ____ I understand the situation.',
    'the report|the letter|the document|the message|the evidence');
  g('Hardly ... when', 'when|than|that|then', 'Cấu trúc chỉ hai việc nối tiếp rất nhanh: Hardly had ... when ...',
    'Hardly had we entered {0} ____ the alarm rang.|Hardly had she left {0} ____ it began to rain.|Hardly had I reached {0} ____ the phone rang.',
    'the building|the station|the hotel|the office|the museum');
  g('No sooner ... than', 'than|when|that|then', 'No sooner had + chủ ngữ + V3 ... than + mệnh đề quá khứ.',
    'No sooner had I opened {0} ____ the phone rang.|No sooner had she read {0} ____ she called me.|No sooner had we checked {0} ____ they arrived.',
    'the letter|the report|the document|the message|the file');
  g('Đảo ngữ Not until', 'did|had|was|has', 'Not until đứng đầu làm đảo trợ động từ ở mệnh đề chính, không đảo mệnh đề until.',
    'Not until she saw {0} ____ she understand.|Not until I read {0} ____ I realise the danger.|Not until we checked {0} ____ we notice the error.',
    'the report|the letter|the document|the message|the evidence');
  g('Giả định bị động sau essential', 'be|been|being|to be', 'Giả định bị động: tính từ yêu cầu + that + chủ ngữ + be + V3.',
    'It is essential that {0} ____ checked.|It is vital that {0} ____ reviewed.|It is important that {0} ____ examined.',
    'every application|each document|the final report|the revised plan|the new contract');
  g('Giả định sau recommend', 'review|reviewing|to review|be review', 'Recommend that + chủ ngữ + động từ nguyên mẫu là cấu trúc giả định.',
    'We recommend that he ____ {0}.|They recommend that she ____ {0}.|I recommend that the panel ____ {0}.',
    'the evidence|the proposal|the whole case|the safety rules|the final decision');
  g('Would rather về quá khứ', 'had|has|having|to have', 'Would rather + người khác + had V3 diễn tả mong muốn khác với việc đã xảy ra.',
    'I would rather you ____ checked {0} yesterday.|She would rather he ____ read {0} earlier.|We would rather they ____ reviewed {0} last week.',
    'the contract|the report|the document|the proposal|the full statement');
  g('It is high time + quá khứ đơn', 'went|gone|going|to go', 'It is high time + chủ ngữ + quá khứ đơn: đã đến lúc phải làm gì.',
    'It is high time we ____ to {0}.|It is high time she ____ to {0}.|It is high time they ____ to {0}.',
    'the office|the station|the meeting|the workshop|the training session');
  g('Phân từ hoàn thành chủ động', 'finished|finish|finishing|finishes', 'Having + V3 diễn tả hành động hoàn tất trước hành động ở mệnh đề chính.',
    'Having ____ {0}, she went home.|Having ____ {0}, we took a break.|Having ____ {0}, he sent an email.',
    'the report|the assignment|the analysis|the investigation|the first draft');
  g('Nguyên mẫu hoàn thành trong tường thuật', 'received|receive|receiving|receives', 'Động từ tường thuật + to have + V3 chỉ việc xảy ra trước thời điểm tường thuật.',
    'He is said to have ____ {0}.|She is believed to have ____ {0}.|They are reported to have ____ {0}.',
    'an award|a warning|a large donation|an invitation|official approval');
  g('All of whom và người', 'whom|who|whose|which', 'Sau of dùng whom để thay cho người trong mệnh đề quan hệ trang trọng.',
    'We hired five {0}, all of ____ speak French.|I met six {0}, all of ____ live locally.|She interviewed ten {0}, all of ____ had experience.',
    'assistants|researchers|translators|consultants|instructors');
  g('Which thay cho cả mệnh đề', 'which|that|what|whose', 'Which sau dấu phẩy có thể thay cho toàn bộ sự việc ở mệnh đề trước.',
    'The team {0}, ____ surprised us.|She {0}, ____ delighted the audience.|He {0}, ____ impressed everyone.',
    'solved the problem|finished ahead of schedule|found a new solution|broke the old record|exceeded expectations');
  g('Provided that chỉ điều kiện', 'return|returns|returning|to return', 'Provided that mở mệnh đề điều kiện; với you dùng return ở hiện tại đơn.',
    'You can borrow {0} provided that you ____ it.|You may use {0} provided that you ____ it today.|You can take {0} provided that you ____ it by Friday.',
    'my laptop|this camera|the equipment|my bicycle|the printer');
  g('Unless và mệnh đề điều kiện', 'Unless|Despite|Without|Because of', 'Unless + mệnh đề nghĩa là trừ khi; các phương án còn lại không đứng trước mệnh đề này.',
    '____ you {0}, you cannot enter.|____ you {0}, they will not admit you.|____ you {0}, we cannot let you in.',
    'show your ID|have a ticket|are on the list|know the password|get permission');
  g('A number of và động từ số nhiều', 'have|has|is|was', 'A number of + danh từ số nhiều đi với động từ số nhiều: have reported.',
    'A number of {0} ____ reported problems.|A number of {0} ____ raised concerns.|A number of {0} ____ requested a review.',
    'customers|employees|applicants|residents|colleagues');
  g('Nguyên mẫu hoàn thành bị động', 'been|being|be|was', 'To have been + V3 là dạng nguyên mẫu hoàn thành bị động.',
    'The bridge is thought to have ____ damaged in {0}.|The roof is said to have ____ damaged in {0}.|The road is believed to have ____ damaged in {0}.',
    'the storm|the earthquake|the flood|the fire|the explosion');
  g('Danh động từ hoàn thành', 'misled|mislead|misleading|misleads', 'Having + V3 tạo danh động từ hoàn thành, chỉ hành động đã xảy ra trước.',
    'He admitted having ____ {0}.|She denied having ____ {0}.|They regretted having ____ {0}.',
    'the committee|the board|the public|investors|the audience');
  g('Phân từ phủ định chỉ nguyên nhân', 'knowing|know|known|knows', 'Not knowing rút gọn mệnh đề nguyên nhân chủ động; chủ ngữ hai vế phải trùng nhau.',
    'Not ____ {0}, she asked for help.|Not ____ {0}, I remained silent.|Not ____ {0}, he could not answer.',
    'the answer|the full story|the exact address|the correct procedure|the reason');
  g('Hedging với seems that', 'seems|seem|seeming|to seem', 'It seems that + mệnh đề là cách trình bày nhận định thận trọng.',
    'It ____ that {0}.|It now ____ that {0}.|It certainly ____ that {0}.',
    'we missed a detail|the figures were wrong|the plan has failed|the problem is serious|the evidence is incomplete');
  g('As if với giả định trái sự thật', 'were|be|being|are', 'As if + quá khứ giả định; were dùng được với he khi điều nói đến trái thực tế.',
    'He is not {0}, but acts as if he ____.|He is not {0}, but speaks as if he ____.|He is not {0}, but behaves as if he ____.',
    'the owner|the manager|the expert|the captain|the author');
  g('Accused, suspected, convicted of', 'of|to|at|from', 'Accuse/suspect/convict somebody of + danh từ/V-ing.',
    'He was accused ____ {0}.|She was suspected ____ {0}.|They were convicted ____ {0}.',
    'stealing the files|misusing the funds|breaking the law|selling stolen goods|destroying evidence');
};
