'use strict';
module.exports = g => {
  g('To be với I', 'am|is|are|be', 'I đi với am ở hiện tại; không dùng is/are hoặc be sau I trong câu này.',
    'I ____ {0}.|Today I ____ {0}.|Right now, I ____ {0}.',
    'ready for lunch|very happy|at the bus stop|in the kitchen|a little hungry');
  g('To be với danh từ số ít', 'is|am|are|be', 'Chủ ngữ số ít dùng is trong câu khẳng định ở hiện tại.',
    'This notebook ____ {0}.|Her jacket ____ {0}.|My backpack ____ {0}.',
    'blue|quite small|in my room|very old|on the chair');
  g('To be với danh từ số nhiều', 'are|am|is|be', 'Chủ ngữ số nhiều dùng are trong câu khẳng định ở hiện tại.',
    'These books ____ {0}.|Those boxes ____ {0}.|My shoes ____ {0}.',
    'under the table|in the car|quite heavy|near the door|very dirty');
  g('Hiện tại đơn: thêm s', 'works|work|working|to work', 'He, she và chủ ngữ ngôi ba số ít dùng works ở hiện tại đơn.',
    'She ____ {0} every day.|He usually ____ {0}.|My uncle ____ {0} on Mondays.',
    'at a bakery|in a small office|with young children|for a local charity|in the city centre');
  g('Hiện tại đơn: ngôi số nhiều', 'work|works|working|to work', 'We, you, they và chủ ngữ số nhiều dùng động từ nguyên mẫu ở hiện tại đơn.',
    'We ____ {0} every day.|They usually ____ {0}.|My parents ____ {0} on Fridays.',
    'in a restaurant|at the local market|with computers|in the garden|at a language school');
  g('Phủ định với does not', "doesn't|don't|isn't|aren't", "He/she/it + doesn't + động từ nguyên mẫu để phủ định ở hiện tại đơn.",
    'She ____ eat {0}.|My brother ____ cook {0}.|He ____ buy {0}.',
    'cheese|chicken|fish|rice|bread');
  g('Phủ định với do not', "don't|doesn't|isn't|aren't", "We/you/they + don't + động từ nguyên mẫu để phủ định ở hiện tại đơn.",
    'We ____ need {0}.|They ____ want {0}.|My friends ____ buy {0}.',
    'new books|big bags|white shoes|red shirts|expensive phones');
  g('Câu hỏi với do', 'Do|Does|Is|Are', 'Dùng Do trước you/we/they khi hỏi ở hiện tại đơn với động từ thường.',
    '____ you buy {0}?|____ they sell {0}?|____ we need {0}?',
    'fresh bread|green tea|brown rice|orange juice|hot milk');
  g('Câu hỏi với does', 'Does|Do|Is|Are', 'Dùng Does trước he/she/chủ ngữ số ít; động từ theo sau giữ nguyên mẫu.',
    '____ she buy {0}?|____ your father sell {0}?|____ he need {0}?',
    'new clothes|old books|fresh fruit|warm socks|black shoes');
  g('Mạo từ a trước phụ âm', 'a|an|these|those', 'Danh từ đếm được số ít bắt đầu bằng âm phụ âm dùng mạo từ a.',
    'This is ____ {0}.|I can see ____ {0}.|There is ____ {0} in the picture.',
    'small dog|red bicycle|big house|yellow bus|green apple');
  g('Mạo từ an trước nguyên âm', 'an|a|these|those', 'Dùng an trước âm nguyên âm; xét âm đầu của từ ngay sau mạo từ.',
    'This is ____ {0}.|We can see ____ {0}.|There is ____ {0} near the door.',
    'old chair|orange bag|empty box|ugly painting|open umbrella');
  g('Tính từ sở hữu her', 'her|hers|she|herself', 'Her đứng trước danh từ để nói vật thuộc về một người nữ.',
    'Anna has a {0}. This is ____ {0}.|Lily has a {0}. That is ____ {0}.|Mia has a {0}. Here is ____ {0}.',
    'red bag|blue hat|new phone|white coat|small notebook');
  g('Đại từ tân ngữ me', 'me|I|my|mine', 'Sau động từ cần đại từ tân ngữ me, không dùng I, my hay mine.',
    'Please help ____ {0}.|Can you help ____ {0}?|My sister helps ____ {0}.',
    'with this bag|with my homework|with the shopping|with this computer|with the housework');
  g('There is với số ít', 'is|are|am|be', 'There is dùng với một danh từ số ít để nói có một vật/người.',
    'There ____ a {0} in the room.|There ____ a {0} near the window.|There ____ a {0} by the door.',
    'small table|black chair|new desk|blue bag|red box');
  g('There are với số nhiều', 'are|is|am|be', 'There are dùng với danh từ số nhiều.',
    'There ____ three {0} here.|There ____ two {0} in the room.|There ____ four {0} by the door.',
    'chairs|bags|boxes|tables|bicycles');
  g('Can + động từ nguyên mẫu', 'play|plays|playing|played', 'Sau can dùng động từ nguyên mẫu không to, không thêm s hay ing.',
    'She can ____ {0}.|We can ____ {0} after school.|My brother can ____ {0}.',
    'chess|tennis|football|basketball|the guitar');
  g('Hiện tại tiếp diễn: is', 'is|are|am|be', 'Hiện tại tiếp diễn với chủ ngữ số ít: is + động từ thêm ing.',
    'Look! The boy ____ {0}.|The girl ____ {0} now.|My sister ____ {0} at the moment.',
    'reading a book|washing a cup|drawing a cat|eating an apple|writing a letter');
  g('Giới từ at trước giờ', 'at|on|in|to', 'Dùng at trước giờ cụ thể trong ngày.',
    'The class starts ____ {0}.|The shop opens ____ {0}.|The bus leaves ____ {0}.',
    "eight o'clock|nine o'clock|ten o'clock|seven thirty|six fifteen");
  g('Giới từ on trước ngày', 'on|at|in|to', 'Dùng on trước thứ/ngày cụ thể trong tuần.',
    'The lesson is ____ {0}.|The game is ____ {0}.|My music class is ____ {0}.',
    'Monday|Tuesday|Wednesday|Thursday|Friday');
  g('How many với danh từ đếm được', 'many|much|a little|any', 'How many đi với danh từ đếm được số nhiều.',
    'How ____ {0} do you need?|How ____ {0} are in the bag?|How ____ {0} can you see?',
    'apples|oranges|books|pencils|bananas');
  g('Let us và động từ nguyên mẫu', 'go|goes|going|gone', 'Sau let us hoặc let\'s dùng động từ nguyên mẫu không to.',
    "Let's ____ to {0}.|Let us ____ to {0} now.|Let's ____ to {0} together.",
    'the park|the library|the beach|the market|the cinema');
  g('Đại từ phản thân ourselves', 'ourselves|us|we|our', 'By ourselves nghĩa là tự chúng tôi làm, không cần người khác giúp.',
    'We planned {0} by ____.|We organised {0} by ____.|We managed {0} by ____.',
    'the party|the picnic|the school concert|the small exhibition|the whole event');
  g('Have got với ngôi ba số ít', 'has|have|having|to have', 'He, she và danh từ số ít dùng has got để diễn tả sở hữu.',
    'She ____ got {0}.|He ____ got {0}.|My cousin ____ got {0}.',
    'a new bike|two sisters|a large family|a red backpack|a small dog');
  g('Those với danh từ số nhiều', 'Those|This|That|It', 'Those dùng trước danh từ số nhiều để chỉ những vật ở xa.',
    '____ {0} over there are mine.|____ {0} near the door are hers.|____ {0} on that table are new.',
    'books|bags|pencils|boxes|notebooks');
  g('Đại từ sở hữu mine', 'mine|my|me|myself', 'Mine đứng độc lập và có nghĩa của tôi; không cần danh từ theo sau.',
    'These {0} belong to me. They are ____.|Those {0} are not yours; they are ____.|I bought these {0}. They are ____.',
    'shoes|gloves|books|pencils|notebooks');
  g('Mạo từ the với vật duy nhất', 'The|A|An|Some', 'Trong ngữ cảnh thông thường trên Trái Đất, mặt trời là duy nhất nên dùng the sun.',
    '____ sun {0}.|____ sun usually {0}.|____ sun often {0}.',
    'rises in the east|sets behind the hills|shines through the clouds|lights up the sky|appears above the trees');
  g('Danh từ số nhiều bất quy tắc children', 'children|child|childs|childes', 'Children là số nhiều bất quy tắc của child; these/those/two yêu cầu danh từ số nhiều.',
    'These ____ {0}.|Those ____ {0}.|Our two ____ {0}.',
    'are playing outside|are waiting here|enjoy this game|need new shoes|speak English');
};
