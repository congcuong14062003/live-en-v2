'use strict';
module.exports = g => {
  g('Quá khứ đơn của động từ có quy tắc', 'visited|visit|visits|visiting', 'Có mốc quá khứ đã kết thúc: dùng quá khứ đơn visited.',
    'We ____ {0} yesterday.|She ____ {0} last week.|They ____ {0} last summer.',
    'the museum|the city centre|a small village|the local market|a flower garden');
  g('Quá khứ bất quy tắc: bought', 'bought|buy|buys|buying', 'Quá khứ đơn của buy là bought; câu có mốc thời gian quá khứ.',
    'He ____ {0} yesterday.|I ____ {0} last Saturday.|We ____ {0} two days ago.',
    'a new jacket|some fresh fruit|a bus ticket|a birthday present|a small camera');
  g('Sau did dùng nguyên mẫu', 'see|saw|seen|seeing', 'Sau trợ động từ did dùng see, không dùng saw hoặc seen.',
    'Did you ____ {0} yesterday?|Did she ____ {0} last night?|Did they ____ {0} on Sunday?',
    'the film|the football match|the new show|the parade|the concert');
  g('Sau did not dùng nguyên mẫu', 'take|took|taken|taking', 'Sau did not dùng động từ nguyên mẫu: take.',
    'We did not ____ {0} yesterday.|He did not ____ {0} last week.|I did not ____ {0} this morning.',
    'the bus|the train|a taxi|the underground|the ferry');
  g('Was với số ít', 'was|were|am|be', 'Dùng was với I/he/she/chủ ngữ số ít trong quá khứ.',
    'She ____ {0} yesterday.|My father ____ {0} last night.|I ____ {0} on Sunday.',
    'at home|very tired|at the station|in the garden|at the hospital');
  g('Were với số nhiều', 'were|was|is|be', 'Dùng were với we/you/they/chủ ngữ số nhiều trong quá khứ.',
    'They ____ {0} yesterday.|We ____ {0} last weekend.|My cousins ____ {0} last night.',
    'at a restaurant|in the library|very busy|at the airport|in the village');
  g('So sánh hơn với than', 'than|then|that|as', 'Cấu trúc so sánh hơn: tính từ dạng so sánh hơn + than.',
    'This {0} is cheaper ____ that one.|My {0} is smaller ____ yours.|Her {0} is older ____ mine.',
    'bicycle|phone|camera|watch|computer');
  g('So sánh nhất với most', 'most|more|much|many', 'So sánh nhất của tính từ dài: the most + tính từ.',
    'Of all ten, this is the ____ interesting {0}.|Of all ten, that was the ____ exciting {0}.|Of all ten, it is the ____ enjoyable {0}.',
    'film in the series|book on the shelf|story in this collection|show this year|part of the story');
  g('So sánh bằng as ... as', 'as|than|that|then', 'So sánh bằng: as + tính từ nguyên dạng + as.',
    'This {0} is as good ____ that one.|My {0} is as old ____ yours.|Her {0} is as small ____ mine.',
    'camera|phone|laptop|watch|bicycle');
  g('Trạng từ bổ nghĩa động từ', 'carefully|careful|carefulness|careless', 'Carefully là trạng từ chỉ cách thực hiện hành động một cách cẩn thận.',
    'Please read {0} ____; every detail matters.|She checked {0} ____ to avoid mistakes.|We examined {0} ____ before signing.',
    'the form|the document|the report|the letter|the contract');
  g('Much với danh từ không đếm được', 'much|many|a few|several', 'How much dùng với danh từ không đếm được.',
    'How ____ {0} do we need?|How ____ {0} is left?|How ____ {0} can I buy?',
    'rice|sugar|flour|butter|cheese');
  g('A few với danh từ số nhiều', 'a few|a little|much|a', 'A few có nghĩa một vài, đi với danh từ đếm được số nhiều.',
    'I bought ____ {0} yesterday.|We need ____ {0} for the trip.|She packed ____ {0} in her bag.',
    'apples|oranges|sandwiches|biscuits|bananas');
  g('Want + to V', 'to buy|buying|buys|bought', 'Sau want dùng to + động từ nguyên mẫu.',
    'I want ____ {0}.|She wants ____ {0} today.|They want ____ {0} for the trip.',
    'a new suitcase|a small tent|a useful map|a warm jacket|a pair of boots');
  g('Enjoy + V-ing', 'reading|read|to read|reads', 'Sau enjoy dùng danh động từ V-ing.',
    'She enjoys ____ {0}.|We enjoy ____ {0} after dinner.|My father enjoys ____ {0}.',
    'short stories|travel magazines|history books|science articles|poems');
  g('Giới từ + danh động từ', 'learning|learn|to learn|learns', 'Sau giới từ in dùng danh từ hoặc V-ing: interested in learning.',
    'She is interested in ____ {0}.|We are interested in ____ {0}.|Are you interested in ____ {0}?',
    'French|Spanish|Italian|German|Japanese');
  g('Tương lai với will', 'visit|visits|visiting|visited', 'Sau will dùng động từ nguyên mẫu không to.',
    'We will ____ {0} tomorrow.|She will ____ {0} next week.|They will ____ {0} next month.',
    'the museum|the old castle|the science centre|the art gallery|the national park');
  g('Dự định be going to', 'to visit|visiting|visits|visited', 'Cấu trúc dự định: be going to + động từ nguyên mẫu.',
    'We are going ____ {0}.|She is going ____ {0} next week.|They are going ____ {0} tomorrow.',
    'the new museum|a mountain village|the old bridge|the local zoo|the art centre');
  g('Should + động từ nguyên mẫu', 'drink|drinks|drinking|drunk', 'Sau should dùng động từ nguyên mẫu không to để đưa ra lời khuyên.',
    'You should ____ {0}.|We should ____ {0} in hot weather.|He should ____ {0} after exercise.',
    'more water|enough water|some water|fresh water|a glass of water');
  g('Because và mệnh đề nguyên nhân', 'because|because of|despite|during', 'Because đi với một mệnh đề có chủ ngữ và động từ.',
    'We stayed inside ____ {0}.|I took an umbrella ____ {0}.|They closed the windows ____ {0}.',
    'it was raining|it was stormy|the wind was strong|the weather was terrible|a storm was coming');
  g('Before + V-ing', 'leaving|leave|to leave|left', 'Sau giới từ before có thể dùng V-ing: before leaving.',
    'Check {0} before ____ the house.|Remember {0} before ____ home.|Do not forget {0} before ____ the flat.',
    'your keys|your phone|your ticket|your bag|your wallet');
  g('Cụm tần suất once a', 'a|an|many|much', 'Once a week nghĩa là mỗi tuần một lần; dùng a trước đơn vị thời gian này.',
    'We clean {0} once ____ week.|She checks {0} twice ____ week.|They wash {0} once ____ week.',
    'the windows|the kitchen|the bathroom|the floors|the car');
  g('To V chỉ mục đích', 'to buy|buys|bought|buy', 'To + V nguyên mẫu có thể diễn tả mục đích của hành động.',
    'I went to the shop ____ {0}.|She went to the market ____ {0}.|We went to the supermarket ____ {0}.',
    'some milk|fresh vegetables|a loaf of bread|some fruit|a bag of rice');
  g('Tính từ đuôi ing chỉ đặc tính', 'boring|bored|bore|bores', 'Boring diễn tả thứ gây chán; bored diễn tả người cảm thấy chán.',
    'The {0} was so ____ that I fell asleep.|I found the {0} very ____.|That {0} was too ____ to watch again.',
    'film|documentary|programme|lecture|show');
  g('Enough sau tính từ', 'enough|too|such|so', 'Enough đứng sau tính từ: adjective + enough + to V.',
    'This {0} is light ____ to carry.|That {0} is small ____ to fit here.|This {0} is cheap ____ to buy.',
    'table|chair|box|shelf|desk');
  g('Any trong phủ định với danh từ không đếm được', 'any|many|a few|an', 'Trong câu phủ định, dùng any với các danh từ không đếm được ở đây.',
    "There isn't ____ {0} left.|We don't have ____ {0}.|She hasn't got ____ {0} at home.",
    'water|sugar|butter|flour|coffee');
  g('Have to diễn tả nghĩa vụ', 'have|has|having|to have', 'Với we/they/I dùng have to + V để nói nghĩa vụ hoặc sự cần thiết.',
    'We ____ to {0}.|They ____ to {0}.|I ____ to {0}.',
    'wear a uniform|arrive on time|show ID|follow these rules|finish before five');
  g('Ought to và lời khuyên', 'to|for|at|of', 'Ought đi với to + động từ nguyên mẫu để đưa ra lời khuyên.',
    'You ought ____ {0}.|We ought ____ {0}.|She ought ____ {0}.',
    'check the address|read the instructions|ask for advice|take a break|tell the truth');
};
