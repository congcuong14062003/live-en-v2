'use strict';
module.exports = g => {
  g('Hiện tại hoàn thành tiếp diễn', 'studying|study|studied|studies', 'Hiện tại hoàn thành tiếp diễn: have/has been + V-ing.',
    'She has been ____ {0} for two hours.|We have been ____ {0} all morning.|He has been ____ {0} since eight.',
    'the new rules|the local climate|ancient history|the latest data|human behaviour');
  g('Quá khứ hoàn thành tiếp diễn', 'working|work|worked|works', 'Quá khứ hoàn thành tiếp diễn: had been + V-ing.',
    'She had been ____ {0} before she took a break.|We had been ____ {0} when the power failed.|He had been ____ {0} before lunch.',
    'on the report|in the laboratory|at the computer|in the garden|on the presentation');
  g('Tương lai tiếp diễn', 'travelling|travel|travelled|travels', 'Tương lai tiếp diễn dùng will be + V-ing.',
    'At this time tomorrow, I will be ____ {0}.|Next Monday morning, she will be ____ {0}.|At noon tomorrow, we will be ____ {0}.',
    'to London|across Europe|by train|through the mountains|along the coast');
  g('Tương lai hoàn thành', 'completed|complete|completing|completes', 'Tương lai hoàn thành: will have + V3, chỉ việc xong trước mốc tương lai.',
    'By Friday, we will have ____ {0}.|She will have ____ {0} by tomorrow.|By next month, I will have ____ {0}.',
    'the training|the first draft|the research|the online course|the safety checks');
  g('Tương lai hoàn thành tiếp diễn', 'working|work|worked|works', 'Tương lai hoàn thành tiếp diễn: will have been + V-ing.',
    'By noon, I will have been ____ {0} for five hours.|By June, she will have been ____ {0} for a year.|By Friday, we will have been ____ {0} for a week.',
    'on this project|at this hospital|with this team|in this office|for this company');
  g('Wish trái hiện tại', 'had|having|to have|have had', 'Wish về điều trái hiện tại dùng quá khứ đơn: wish + chủ ngữ + had.',
    'I wish I ____ {0} now.|She wishes she ____ {0} right now.|We wish we ____ {0} at the moment.',
    'more time|a better camera|a larger budget|a quieter office|a reliable car');
  g('Wish tiếc nuối quá khứ', 'taken|take|took|taking', 'Tiếc nuối quá khứ: wish + chủ ngữ + had + V3.',
    'I wish I had ____ {0} last Friday.|She wishes she had ____ {0} last week.|We wish we had ____ {0} before the trip.',
    'your advice|the earlier train|a map|more photographs|a warm coat');
  g('Điều kiện hỗn hợp: kết quả hiện tại', "wouldn't|hadn't|haven't|wasn't", 'If + had V3 chỉ điều kiện quá khứ; would/wouldn\'t + V chỉ kết quả hiện tại.',
    'If I had rested, I ____ feel {0} now.|If she had slept, she ____ feel {0} now.|If we had taken a break, we ____ feel {0} now.',
    'so tired|so exhausted|so sleepy|so weak|so stressed');
  g('Suy đoán quá khứ với must have', 'left|leave|leaving|leaves', 'Must have + V3 diễn tả suy đoán chắc chắn về một việc trong quá khứ.',
    'He must have ____ {0} at home.|She must have ____ {0} on the train.|They must have ____ {0} in the taxi.',
    'the keys|the tickets|the documents|the passports|the bags');
  g('Lẽ ra nên làm: should have', 'checked|check|checking|checks', 'Should have + V3: lẽ ra nên làm một việc nhưng đã không làm.',
    'You should have ____ {0} before leaving.|We should have ____ {0} yesterday.|She should have ____ {0} before paying.',
    'the address|the timetable|the price|the booking|the details');
  g('Không cần nhưng đã làm: need not have', 'bought|buy|buying|buys', 'Need not have + V3 nói việc đã làm nhưng thực ra không cần thiết.',
    'You need not have ____ {0}; we have enough.|We need not have ____ {0}; there is plenty.|She need not have ____ {0}; I already had some.',
    'extra food|more bread|so much fruit|additional paper|more stationery');
  g('Bị động với động từ khuyết thiếu', 'signed|sign|signing|signs', 'Động từ khuyết thiếu + be + V3 tạo cấu trúc bị động.',
    'The {0} must be ____ today.|The {0} should be ____ by Friday.|The {0} will be ____ tomorrow.',
    'contract|application form|agreement|permission slip|official letter');
  g('Bị động hiện tại hoàn thành', 'sent|send|sending|sends', 'Bị động hiện tại hoàn thành: have/has been + V3.',
    'The {0} has already been ____.|This {0} has just been ____.|Our {0} has not been ____ yet.',
    'report|invoice|invitation|parcel|application');
  g('Nhờ người làm với have something done', 'serviced|service|servicing|services', 'Have + tân ngữ + V3: nhờ người khác làm việc đó cho mình.',
    'I had my {0} ____ yesterday.|She is having her {0} ____ today.|We will have our {0} ____ next week.',
    'car|motorcycle|van|boiler|air conditioner');
  g('Allow + tân ngữ + to V', 'to use|using|uses|used', 'Allow somebody to do something: cho phép ai làm gì.',
    'They allowed us ____ {0}.|She allows visitors ____ {0}.|The manager allowed me ____ {0}.',
    'the meeting room|the kitchen|the printer|the car park|the computer');
  g('Make + tân ngữ + nguyên mẫu', 'rewrite|to rewrite|rewriting|rewrote', 'Make somebody do something ở chủ động dùng động từ nguyên mẫu không to.',
    'The editor made me ____ {0}.|Our tutor made us ____ {0}.|She made him ____ {0}.',
    'the introduction|the final paragraph|the whole article|the conclusion|the first chapter');
  g('Prevent from + V-ing', 'entering|enter|to enter|entered', 'Prevent somebody from + V-ing: ngăn ai làm việc gì.',
    'The guard prevented us from ____ {0}.|The barrier prevented people from ____ {0}.|The police prevented them from ____ {0}.',
    'the building|the tunnel|the laboratory|the stadium|the restricted area');
  g('Quan hệ rút gọn chủ động', 'waiting|wait|waited|waits', 'Mệnh đề chủ động who are waiting có thể rút gọn thành waiting.',
    'The people ____ {0} are tourists.|The students ____ {0} need tickets.|The passengers ____ {0} look tired.',
    'outside|at the entrance|near the gate|in the queue|by the bus stop');
  g('Quan hệ rút gọn bị động', 'written|writing|wrote|write', 'Mệnh đề bị động which were written rút gọn thành written.',
    'The letters ____ by {0} were published.|The reports ____ by {0} are useful.|The articles ____ by {0} won awards.',
    'local residents|the volunteers|our students|young researchers|independent experts');
  g('So sánh kép the more ... the more', 'more|most|many|much', 'So sánh kép: The more ..., the more ... để nói hai mức độ thay đổi cùng nhau.',
    'The more you read, the ____ you learn about {0}.|The more we practise, the ____ we understand {0}.|The more she studies, the ____ she knows about {0}.',
    'English grammar|human behaviour|ancient history|the natural world|modern science');
  g('Not only ... but also', 'but|and|or|nor', 'Cặp liên từ tương liên: not only ... but also ...',
    'She is not only talented ____ also {0}.|He is not only intelligent ____ also {0}.|Our teacher is not only experienced ____ also {0}.',
    'patient|creative|hard-working|generous|reliable');
  g('Give up + V-ing', 'playing|to play|played|plays', 'Sau cụm động từ give up dùng V-ing: từ bỏ việc làm gì.',
    'He gave up ____ {0}.|She is thinking of giving up ____ {0}.|I do not want to give up ____ {0}.',
    'football|tennis|computer games|chess|the violin');
  g('Either ... or', 'or|nor|but|and', 'Either ... or nối hai lựa chọn thay thế nhau.',
    'You can either read {0} ____ ask for help.|We can either discuss {0} ____ postpone it.|She can either check {0} ____ call the office.',
    'the report|the proposal|the document|the contract|the agreement');
  g('Little với danh từ không đếm được', 'little|few|many|a few', 'Little dùng với danh từ không đếm được; very little nghĩa là rất ít.',
    'Very ____ {0} is available.|There is very ____ {0} at present.|We have very ____ {0} to work with.',
    'information|evidence|funding|equipment|research');
  g('Such ... that với cụm danh từ', 'such|so|very|too', 'Such + a/an + tính từ + danh từ + that chỉ mức độ dẫn đến kết quả.',
    'It was ____ a {0} that everyone complained.|This was ____ a {0} that we asked for a refund.|That was ____ a {0} that nobody returned.',
    'disappointing show|poor performance|bad experience|terrible meal|boring event');
  g('Both ... and', 'and|or|nor|but', 'Both ... and nối hai thành phần cùng được khẳng định.',
    'It requires both {0} ____ {1}.|We need both {0} ____ {1}.|She values both {0} ____ {1}.',
    'clarity~accuracy|speed~reliability|time~effort|patience~skill|care~attention');
};
