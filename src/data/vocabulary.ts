import type { VocabItem, VocabTopic } from '../types';
import { VOCAB_EXPANSION } from './vocabulary-expansion';
import { VOCAB_EXPANSION_2 } from './vocabulary-expansion-2';

export const VOCAB_TOPICS: { id: VocabTopic; labelVi: string; labelEn: string; emoji: string; color: string }[] = [
  { id: 'space', labelVi: 'Vũ trụ & Khoa học', labelEn: 'Space & Science', emoji: '🚀', color: '#8B5CF6' },
  { id: 'jobs', labelVi: 'Nghề nghiệp & Nơi chốn', labelEn: 'Jobs & Places', emoji: '👷', color: '#38BDF8' },
  { id: 'school', labelVi: 'Trường học & Môn học', labelEn: 'School & Subjects', emoji: '📚', color: '#FFB830' },
  { id: 'travel', labelVi: 'Du lịch & Giao thông', labelEn: 'Travel & Holidays', emoji: '✈️', color: '#FB7185' },
  { id: 'food', labelVi: 'Ẩm thực & Sức khỏe', labelEn: 'Food & Health', emoji: '🥗', color: '#34D399' },
  { id: 'nature', labelVi: 'Thiên nhiên & Thời tiết', labelEn: 'Nature & Weather', emoji: '🌦️', color: '#22C55E' },
  { id: 'sports', labelVi: 'Thể thao & Sở thích', labelEn: 'Sports & Hobbies', emoji: '🏆', color: '#F59E0B' },
  { id: 'grammar', labelVi: 'Tính từ & Từ nối A2', labelEn: 'Adjectives & Connectors', emoji: '⚡', color: '#EC4899' },
];

export const FLYERS_VOCAB: VocabItem[] = [
  // Space & Science
  { id: 'v-astronaut', word: 'astronaut', ipa: '/ˈæstrənɔːt/', meaningVi: 'phi hành gia', pos: 'noun', topic: 'space', example: 'The astronaut floated outside the rocket.', exampleVi: 'Phi hành gia lơ lửng bên ngoài tên lửa.', emoji: '👨‍🚀', level: 'A2' },
  { id: 'v-planet', word: 'planet', ipa: '/ˈplænɪt/', meaningVi: 'hành tinh', pos: 'noun', topic: 'space', example: 'Mars is a red planet in our solar system.', exampleVi: 'Sao Hỏa là một hành tinh màu đỏ.', emoji: '🪐', level: 'A2' },
  { id: 'v-rocket', word: 'rocket', ipa: '/ˈrɒkɪt/', meaningVi: 'tên lửa', pos: 'noun', topic: 'space', example: 'The silver rocket flew into the night sky.', exampleVi: 'Tên lửa màu bạc bay vào bầu trời đêm.', emoji: '🚀', level: 'A2' },
  { id: 'v-spaceship', word: 'spaceship', ipa: '/ˈspeɪsʃɪp/', meaningVi: 'tàu vũ trụ', pos: 'noun', topic: 'space', example: 'They landed the spaceship near a cave.', exampleVi: 'Họ hạ cánh tàu vũ trụ gần một hang động.', emoji: '🛸', level: 'A2' },
  { id: 'v-telescope', word: 'telescope', ipa: '/ˈtelɪskəʊp/', meaningVi: 'kính thiên văn', pos: 'noun', topic: 'space', example: 'We saw bright stars with a big telescope.', exampleVi: 'Chúng tớ nhìn thấy sao sáng bằng kính thiên văn lớn.', emoji: '🔭', level: 'A2' },
  { id: 'v-experiment', word: 'experiment', ipa: '/ɪkˈsperɪmənt/', meaningVi: 'thí nghiệm', pos: 'noun', topic: 'space', example: 'Our science teacher showed us a fun experiment.', exampleVi: 'Cô giáo khoa học cho chúng tớ xem thí nghiệm vui.', emoji: '🧪', level: 'A2' },
  { id: 'v-battery', word: 'battery', ipa: '/ˈbætəri/', meaningVi: 'cục pin', pos: 'noun', topic: 'space', example: 'My torch needs a new battery.', exampleVi: 'Đèn pin của tớ cần một cục pin mới.', emoji: '🔋', level: 'A2' },
  { id: 'v-flashlight', word: 'torch', ipa: '/tɔːtʃ/', meaningVi: 'đèn pin', pos: 'noun', topic: 'space', example: 'Take a torch when you camp in the dark.', exampleVi: 'Hãy mang đèn pin khi cắm trại lúc trời tối.', emoji: '🔦', level: 'A2' },
  { id: 'v-engine', word: 'engine', ipa: '/ˈendʒɪn/', meaningVi: 'động cơ', pos: 'noun', topic: 'space', example: 'The train engine made a loud noise.', exampleVi: 'Động cơ tàu hỏa phát ra tiếng rất to.', emoji: '⚙️', level: 'A2' },
  { id: 'v-environment', word: 'environment', ipa: '/ɪnˈvaɪrənmənt/', meaningVi: 'môi trường', pos: 'noun', topic: 'space', example: 'We should protect the environment.', exampleVi: 'Chúng ta nên bảo vệ môi trường.', emoji: '🌍', level: 'A2' },

  // Jobs & Places
  { id: 'v-journalist', word: 'journalist', ipa: '/ˈdʒɜːnəlɪst/', meaningVi: 'nhà báo / phóng viên', pos: 'noun', topic: 'jobs', example: 'The journalist writes stories for a newspaper.', exampleVi: 'Nhà báo viết tin cho một tờ báo.', emoji: '📰', level: 'A2' },
  { id: 'v-mechanic', word: 'mechanic', ipa: '/məˈkænɪk/', meaningVi: 'thợ sửa máy/xe', pos: 'noun', topic: 'jobs', example: 'The mechanic repaired my dad’s car.', exampleVi: 'Bác thợ sửa máy đã sửa xe cho bố tớ.', emoji: '🔧', level: 'A2' },
  { id: 'v-firefighter', word: 'firefighter', ipa: '/ˈfaɪəfaɪtə/', meaningVi: 'lính cứu hỏa', pos: 'noun', topic: 'jobs', example: 'Firefighters wear helmets and special coats.', exampleVi: 'Lính cứu hỏa đội mũ bảo hiểm và mặc áo chuyên dụng.', emoji: '🚒', level: 'A2' },
  { id: 'v-engineer', word: 'engineer', ipa: '/ˌendʒɪˈnɪə/', meaningVi: 'kỹ sư', pos: 'noun', topic: 'jobs', example: 'An engineer builds bridges and machines.', exampleVi: 'Kỹ sư xây dựng cầu và máy móc.', emoji: '👷', level: 'A2' },
  { id: 'v-pilot', word: 'pilot', ipa: '/ˈpaɪlət/', meaningVi: 'phi công', pos: 'noun', topic: 'jobs', example: 'The pilot flew safely through the clouds.', exampleVi: 'Phi công lái máy bay an toàn qua những đám mây.', emoji: '✈️', level: 'A2' },
  { id: 'v-chemist', word: 'chemist', ipa: '/ˈkemɪst/', meaningVi: 'hiệu thuốc / dược sĩ', pos: 'noun', topic: 'jobs', example: 'Mum bought medicine at the chemist.', exampleVi: 'Mẹ mua thuốc ở hiệu thuốc.', emoji: '💊', level: 'A2' },
  { id: 'v-museum', word: 'museum', ipa: '/mjuːˈziːəm/', meaningVi: 'bảo tàng', pos: 'noun', topic: 'jobs', example: 'We saw dinosaur bones at the museum.', exampleVi: 'Chúng tớ xem xương khủng long ở bảo tàng.', emoji: '🏛️', level: 'A2' },
  { id: 'v-theatre', word: 'theatre', ipa: '/ˈθɪətə/', meaningVi: 'nhà hát', pos: 'noun', topic: 'jobs', example: 'The actors performed on the theatre stage.', exampleVi: 'Các diễn viên biểu diễn trên sân khấu nhà hát.', emoji: '🎭', level: 'A2' },
  { id: 'v-university', word: 'university', ipa: '/ˌjuːnɪˈvɜːsəti/', meaningVi: 'trường đại học', pos: 'noun', topic: 'jobs', example: 'My older sister studies art at university.', exampleVi: 'Chị gái tớ học mỹ thuật ở trường đại học.', emoji: '🎓', level: 'A2' },
  { id: 'v-factory', word: 'factory', ipa: '/ˈfæktəri/', meaningVi: 'nhà máy', pos: 'noun', topic: 'jobs', example: 'This factory makes chocolate biscuits.', exampleVi: 'Nhà máy này sản xuất bánh quy sô-cô-la.', emoji: '🏭', level: 'A2' },
  { id: 'v-castle', word: 'castle', ipa: '/ˈkɑːsl/', meaningVi: 'lâu đài', pos: 'noun', topic: 'jobs', example: 'There is an old stone castle on the hill.', exampleVi: 'Có một tòa lâu đài đá cổ trên đồi.', emoji: '🏰', level: 'A2' },
  { id: 'v-restaurant', word: 'restaurant', ipa: '/ˈrestərɒnt/', meaningVi: 'nhà hàng', pos: 'noun', topic: 'jobs', example: 'We had pizza at a nice restaurant.', exampleVi: 'Chúng tớ ăn pizza ở một nhà hàng đẹp.', emoji: '🍽️', level: 'A2' },

  // School & Subjects
  { id: 'v-timetable', word: 'timetable', ipa: '/ˈtaɪmteɪbl/', meaningVi: 'thời khóa biểu', pos: 'noun', topic: 'school', example: 'Look at the timetable to check our next class.', exampleVi: 'Xem thời khóa biểu để biết tiết tiếp theo nhé.', emoji: '🗓️', level: 'A2' },
  { id: 'v-dictionary', word: 'dictionary', ipa: '/ˈdɪkʃənri/', meaningVi: 'từ điển', pos: 'noun', topic: 'school', example: 'Use a dictionary if you don’t know a word.', exampleVi: 'Dùng từ điển nếu con không biết một từ nào đó.', emoji: '📖', level: 'A2' },
  { id: 'v-geography', word: 'geography', ipa: '/dʒiˈɒɡrəfi/', meaningVi: 'môn Địa lý', pos: 'noun', topic: 'school', example: 'In geography, we study maps and countries.', exampleVi: 'Trong giờ Địa lý, tụi tớ học bản đồ và các nước.', emoji: '🗺️', level: 'A2' },
  { id: 'v-history', word: 'history', ipa: '/ˈhɪstəri/', meaningVi: 'môn Lịch sử', pos: 'noun', topic: 'school', example: 'History tells us about people from the past.', exampleVi: 'Lịch sử kể về con người thời xưa.', emoji: '🏺', level: 'A2' },
  { id: 'v-magazine', word: 'magazine', ipa: '/ˌmæɡəˈziːn/', meaningVi: 'tạp chí', pos: 'noun', topic: 'school', example: 'She read a colourful science magazine.', exampleVi: 'Bạn ấy đọc một cuốn tạp chí khoa học nhiều màu.', emoji: '📕', level: 'A2' },
  { id: 'v-scissors', word: 'scissors', ipa: '/ˈsɪzəz/', meaningVi: 'cái kéo', pos: 'noun', topic: 'school', example: 'Be careful when you use sharp scissors.', exampleVi: 'Cẩn thận khi dùng kéo sắc nhé.', emoji: '✂️', level: 'A2' },
  { id: 'v-glue', word: 'glue', ipa: '/ɡluː/', meaningVi: 'hồ dán / keo dán', pos: 'noun', topic: 'school', example: 'Stick the photo in your notebook with glue.', exampleVi: 'Dán ảnh vào vở bằng keo dán nhé.', emoji: '🧴', level: 'A2' },
  { id: 'v-envelope', word: 'envelope', ipa: '/ˈenvələʊp/', meaningVi: 'phong bì', pos: 'noun', topic: 'school', example: 'Put the letter inside the white envelope.', exampleVi: 'Bỏ bức thư vào trong phong bì trắng nhé.', emoji: '✉️', level: 'A2' },
  { id: 'v-calendar', word: 'calendar', ipa: '/ˈkælɪndə/', meaningVi: 'tờ lịch', pos: 'noun', topic: 'school', example: 'I wrote my exam date on the calendar.', exampleVi: 'Tớ ghi ngày thi lên tờ lịch rồi.', emoji: '📅', level: 'A2' },
  { id: 'v-uniform', word: 'uniform', ipa: '/ˈjuːnɪfɔːm/', meaningVi: 'đồng phục', pos: 'noun', topic: 'school', example: 'All students wear a blue uniform on Mondays.', exampleVi: 'Mọi học sinh mặc đồng phục xanh vào thứ Hai.', emoji: '👕', level: 'A2' },

  // Travel & Holidays
  { id: 'v-airport', word: 'airport', ipa: '/ˈeəpɔːt/', meaningVi: 'sân bay', pos: 'noun', topic: 'travel', example: 'We arrived at the airport two hours early.', exampleVi: 'Chúng tớ đến sân bay sớm hai tiếng.', emoji: '🛫', level: 'A2' },
  { id: 'v-passenger', word: 'passenger', ipa: '/ˈpæsɪndʒə/', meaningVi: 'hành khách', pos: 'noun', topic: 'travel', example: 'Every passenger showed their ticket.', exampleVi: 'Mỗi hành khách đều xuất trình vé.', emoji: '🧳', level: 'A2' },
  { id: 'v-suitcase', word: 'suitcase', ipa: '/ˈsuːtkeɪs/', meaningVi: 'vali', pos: 'noun', topic: 'travel', example: 'Her heavy suitcase is full of clothes.', exampleVi: 'Vali nặng của cô ấy đầy quần áo.', emoji: '💼', level: 'A2' },
  { id: 'v-passport', word: 'passport', ipa: '/ˈpɑːspɔːt/', meaningVi: 'hộ chiếu', pos: 'noun', topic: 'travel', example: 'Don’t forget your passport when flying abroad.', exampleVi: 'Đừng quên hộ chiếu khi bay ra nước ngoài.', emoji: '🛂', level: 'A2' },
  { id: 'v-journey', word: 'journey', ipa: '/ˈdʒɜːni/', meaningVi: 'chuyến hành trình', pos: 'noun', topic: 'travel', example: 'The bus journey to the beach took one hour.', exampleVi: 'Chuyến xe buýt đi biển mất một tiếng.', emoji: '🚌', level: 'A2' },
  { id: 'v-adventure', word: 'adventure', ipa: '/ədˈventʃə/', meaningVi: 'cuộc phiêu lưu', pos: 'noun', topic: 'travel', example: 'Camping on the island was an exciting adventure.', exampleVi: 'Cắm trại trên đảo là một cuộc phiêu lưu thú vị.', emoji: '🧭', level: 'A2' },
  { id: 'v-tent', word: 'tent', ipa: '/tent/', meaningVi: 'lều cắm trại', pos: 'noun', topic: 'travel', example: 'We slept inside a green tent under the stars.', exampleVi: 'Chúng tớ ngủ trong lều xanh dưới bầu trời sao.', emoji: '⛺', level: 'A2' },
  { id: 'v-bridge', word: 'bridge', ipa: '/brɪdʒ/', meaningVi: 'cây cầu', pos: 'noun', topic: 'travel', example: 'Walk across the wooden bridge to the park.', exampleVi: 'Đi qua cây cầu gỗ để tới công viên nhé.', emoji: '🌉', level: 'A2' },
  { id: 'v-ambulance', word: 'ambulance', ipa: '/ˈæmbjələns/', meaningVi: 'xe cứu thương', pos: 'noun', topic: 'travel', example: 'The ambulance took the boy to hospital.', exampleVi: 'Xe cứu thương đưa cậu bé tới bệnh viện.', emoji: '🚑', level: 'A2' },
  { id: 'v-bicycle', word: 'bicycle', ipa: '/ˈbaɪsɪkl/', meaningVi: 'xe đạp', pos: 'noun', topic: 'travel', example: 'He rides his bicycle to school every day.', exampleVi: 'Cậu ấy đạp xe đi học mỗi ngày.', emoji: '🚲', level: 'A1' },

  // Food & Health
  { id: 'v-biscuit', word: 'biscuit', ipa: '/ˈbɪskɪt/', meaningVi: 'bánh quy', pos: 'noun', topic: 'food', example: 'Would you like a chocolate biscuit?', exampleVi: 'Cậu có muốn một chiếc bánh quy sô-cô-la không?', emoji: '🍪', level: 'A2' },
  { id: 'v-honey', word: 'honey', ipa: '/ˈhʌni/', meaningVi: 'mật ong', pos: 'noun', topic: 'food', example: 'Bees make sweet golden honey.', exampleVi: 'Những chú ong làm ra mật ong vàng ngọt.', emoji: '🍯', level: 'A2' },
  { id: 'v-yoghurt', word: 'yoghurt', ipa: '/ˈjɒɡət/', meaningVi: 'sữa chua', pos: 'noun', topic: 'food', example: 'I eat strawberry yoghurt for breakfast.', exampleVi: 'Tớ ăn sữa chua dâu vào bữa sáng.', emoji: '🥣', level: 'A2' },
  { id: 'v-sugar', word: 'sugar', ipa: '/ˈʃʊɡə/', meaningVi: 'đường (gia vị)', pos: 'noun', topic: 'food', example: 'Don’t put too much sugar in the tea.', exampleVi: 'Đừng cho quá nhiều đường vào trà nhé.', emoji: '🧂', level: 'A2' },
  { id: 'v-medicine', word: 'medicine', ipa: '/ˈmedsn/', meaningVi: 'thuốc chữa bệnh', pos: 'noun', topic: 'food', example: 'Take this medicine twice a day.', exampleVi: 'Uống thuốc này ngày hai lần nhé.', emoji: '🩺', level: 'A2' },
  { id: 'v-flour', word: 'flour', ipa: '/ˈflaʊə/', meaningVi: 'bột mì', pos: 'noun', topic: 'food', example: 'We need flour and eggs to bake a cake.', exampleVi: 'Chúng ta cần bột mì và trứng để nướng bánh.', emoji: '🌾', level: 'A2' },
  { id: 'v-meal', word: 'meal', ipa: '/miːl/', meaningVi: 'bữa ăn', pos: 'noun', topic: 'food', example: 'Dinner is my favourite meal of the day.', exampleVi: 'Bữa tối là bữa ăn tớ thích nhất trong ngày.', emoji: '🍱', level: 'A2' },
  { id: 'v-chopsticks', word: 'chopsticks', ipa: '/ˈtʃɒpstɪks/', meaningVi: 'đôi đũa', pos: 'noun', topic: 'food', example: 'I eat noodles with wooden chopsticks.', exampleVi: 'Tớ ăn mì bằng đôi đũa gỗ.', emoji: '🥢', level: 'A2' },
  { id: 'v-pizza', word: 'olive', ipa: '/ˈɒlɪv/', meaningVi: 'quả ô-liu', pos: 'noun', topic: 'food', example: 'Dad likes black olives on his pizza.', exampleVi: 'Bố thích quả ô-liu đen trên pizza.', emoji: '🫒', level: 'A2' },
  { id: 'v-strawberry', word: 'strawberry', ipa: '/ˈstrɔːbəri/', meaningVi: 'quả dâu tây', pos: 'noun', topic: 'food', example: 'The strawberry jam tastes delicious.', exampleVi: 'Mứt dâu tây ăn rất ngon.', emoji: '🍓', level: 'A1' },

  // Nature & Weather
  { id: 'v-dinosaur', word: 'dinosaur', ipa: '/ˈdaɪnəsɔː/', meaningVi: 'khủng long', pos: 'noun', topic: 'nature', example: 'Dinosaurs lived on Earth millions of years ago.', exampleVi: 'Khủng long sống trên Trái Đất hàng triệu năm trước.', emoji: '🦕', level: 'A2' },
  { id: 'v-desert', word: 'desert', ipa: '/ˈdezət/', meaningVi: 'sa mạc', pos: 'noun', topic: 'nature', example: 'A desert is very dry and sandy.', exampleVi: 'Sa mạc rất khô và đầy cát.', emoji: '🏜️', level: 'A2' },
  { id: 'v-volcano', word: 'volcano', ipa: '/vɒlˈkeɪnəʊ/', meaningVi: 'núi lửa', pos: 'noun', topic: 'nature', example: 'Smoke came out of the top of the volcano.', exampleVi: 'Khói bốc lên từ đỉnh núi lửa.', emoji: '🌋', level: 'A2' },
  { id: 'v-butterfly', word: 'butterfly', ipa: '/ˈbʌtəflaɪ/', meaningVi: 'con bướm', pos: 'noun', topic: 'nature', example: 'A yellow butterfly landed on the flower.', exampleVi: 'Một con bướm vàng đậu lên bông hoa.', emoji: '🦋', level: 'A2' },
  { id: 'v-octopus', word: 'octopus', ipa: '/ˈɒktəpəs/', meaningVi: 'con bạch tuộc', pos: 'noun', topic: 'nature', example: 'An octopus has eight long arms.', exampleVi: 'Bạch tuộc có tám cái xúc tu dài.', emoji: '🐙', level: 'A2' },
  { id: 'v-camel', word: 'camel', ipa: '/ˈkæml/', meaningVi: 'con lạc đà', pos: 'noun', topic: 'nature', example: 'Camels can walk for days without water.', exampleVi: 'Lạc đà có thể đi nhiều ngày không cần nước.', emoji: '🐫', level: 'A2' },
  { id: 'v-storm', word: 'storm', ipa: '/stɔːm/', meaningVi: 'cơn bão', pos: 'noun', topic: 'nature', example: 'Close the window before the storm arrives.', exampleVi: 'Đóng cửa sổ trước khi cơn bão tới nhé.', emoji: '⛈️', level: 'A2' },
  { id: 'v-foggy', word: 'foggy', ipa: '/ˈfɒɡi/', meaningVi: 'có sương mù', pos: 'adj', topic: 'nature', example: 'It was too foggy to see the mountains.', exampleVi: 'Trời quá sương mù nên không thấy núi.', emoji: '🌫️', level: 'A2' },
  { id: 'v-cave', word: 'cave', ipa: '/keɪv/', meaningVi: 'hang động', pos: 'noun', topic: 'nature', example: 'Bats often sleep inside a dark cave.', exampleVi: 'Dơi thường ngủ trong hang động tối.', emoji: '🕳️', level: 'A2' },
  { id: 'v-rainbow', word: 'rainbow', ipa: '/ˈreɪnbəʊ/', meaningVi: 'cầu vồng', pos: 'noun', topic: 'nature', example: 'A bright rainbow appeared after the rain.', exampleVi: 'Cầu vồng rực rỡ hiện ra sau cơn mưa.', emoji: '🌈', level: 'A1' },

  // Sports & Hobbies
  { id: 'v-competition', word: 'competition', ipa: '/ˌkɒmpəˈtɪʃn/', meaningVi: 'cuộc thi', pos: 'noun', topic: 'sports', example: 'She won first prize in the art competition.', exampleVi: 'Bạn ấy đoạt giải nhất cuộc thi vẽ.', emoji: '🏆', level: 'A2' },
  { id: 'v-concert', word: 'concert', ipa: '/ˈkɒnsət/', meaningVi: 'buổi hòa nhạc', pos: 'noun', topic: 'sports', example: 'My brother played drums at the school concert.', exampleVi: 'Anh tớ chơi trống ở buổi hòa nhạc trường.', emoji: '🎵', level: 'A2' },
  { id: 'v-instrument', word: 'instrument', ipa: '/ˈɪnstrəmənt/', meaningVi: 'nhạc cụ', pos: 'noun', topic: 'sports', example: 'The violin is a difficult instrument to play.', exampleVi: 'Đàn vi-ô-lông là một nhạc cụ khó chơi.', emoji: '🎻', level: 'A2' },
  { id: 'v-snowboard', word: 'snowboard', ipa: '/ˈsnəʊbɔːd/', meaningVi: 'ván trượt tuyết', pos: 'noun', topic: 'sports', example: 'He stood on his snowboard on the snowy hill.', exampleVi: 'Cậu ấy đứng trên ván trượt tuyết trên đồi.', emoji: '🏂', level: 'A2' },
  { id: 'v-sledge', word: 'sledge', ipa: '/sledʒ/', meaningVi: 'xe trượt tuyết', pos: 'noun', topic: 'sports', example: 'The children pulled their sledge up the hill.', exampleVi: 'Bọn trẻ kéo xe trượt tuyết lên đồi.', emoji: '🛷', level: 'A2' },
  { id: 'v-prize', word: 'prize', ipa: '/praɪz/', meaningVi: 'giải thưởng', pos: 'noun', topic: 'sports', example: 'The winner gets a shiny gold prize.', exampleVi: 'Người thắng nhận được giải thưởng vàng sáng bóng.', emoji: '🥇', level: 'A2' },
  { id: 'v-puzzle', word: 'puzzle', ipa: '/ˈpʌzl/', meaningVi: 'trò xếp hình / câu đố', pos: 'noun', topic: 'sports', example: 'We finished a 500-piece puzzle together.', exampleVi: 'Chúng tớ hoàn thành bức ghép 500 mảnh cùng nhau.', emoji: '🧩', level: 'A2' },
  { id: 'v-racket', word: 'racket', ipa: '/ˈrækɪt/', meaningVi: 'vợt (cầu lông/tennis)', pos: 'noun', topic: 'sports', example: 'Bring your tennis racket tomorrow morning.', exampleVi: 'Sáng mai nhớ mang vợt tennis nhé.', emoji: '🎾', level: 'A2' },
  { id: 'v-pyramid', word: 'pyramid', ipa: '/ˈpɪrəmɪd/', meaningVi: 'kim tự tháp', pos: 'noun', topic: 'sports', example: 'We built a sand pyramid on the beach.', exampleVi: 'Tụi tớ xây kim tự tháp cát trên bãi biển.', emoji: '🔺', level: 'A2' },
  { id: 'v-festival', word: 'festival', ipa: '/ˈfestɪvl/', meaningVi: 'lễ hội', pos: 'noun', topic: 'sports', example: 'The music festival lasts for three days.', exampleVi: 'Lễ hội âm nhạc kéo dài ba ngày.', emoji: '🎉', level: 'A2' },

  // Adjectives & Connectors (crucial for R&W Part 4 & 6!)
  { id: 'v-friendly', word: 'friendly', ipa: '/ˈfrendli/', meaningVi: 'thân thiện', pos: 'adj', topic: 'grammar', example: 'Everyone in our class is very friendly.', exampleVi: 'Mọi người trong lớp tớ đều rất thân thiện.', emoji: '😊', level: 'A2' },
  { id: 'v-enormous', word: 'enormous', ipa: '/ɪˈnɔːməs/', meaningVi: 'khổng lồ', pos: 'adj', topic: 'grammar', example: 'They saw an enormous whale in the sea.', exampleVi: 'Họ nhìn thấy một con cá voi khổng lồ trên biển.', emoji: '🐋', level: 'A2' },
  { id: 'v-expensive', word: 'expensive', ipa: '/ɪkˈspensɪv/', meaningVi: 'đắt tiền', pos: 'adj', topic: 'grammar', example: 'That golden watch looks very expensive.', exampleVi: 'Chiếc đồng hồ vàng kia trông rất đắt tiền.', emoji: '💎', level: 'A2' },
  { id: 'v-delicious', word: 'delicious', ipa: '/dɪˈlɪʃəs/', meaningVi: 'thơm ngon', pos: 'adj', topic: 'grammar', example: 'Grandma baked a delicious apple pie.', exampleVi: 'Bà nướng một chiếc bánh táo thơm ngon.', emoji: '🥧', level: 'A2' },
  { id: 'v-important', word: 'important', ipa: '/ɪmˈpɔːtnt/', meaningVi: 'quan trọng', pos: 'adj', topic: 'grammar', example: 'Sleep is very important before an exam.', exampleVi: 'Ngủ đủ giấc rất quan trọng trước kỳ thi.', emoji: '⭐', level: 'A2' },
  { id: 'v-empty', word: 'empty', ipa: '/ˈempti/', meaningVi: 'trống rỗng', pos: 'adj', topic: 'grammar', example: 'The classroom was empty after five o’clock.', exampleVi: 'Lớp học trống không sau năm giờ.', emoji: '🫙', level: 'A2' },
  { id: 'v-already', word: 'already', ipa: '/ɔːlˈredi/', meaningVi: 'đã rồi', pos: 'adv', topic: 'grammar', example: 'I have already finished my homework.', exampleVi: 'Con đã làm xong bài tập về nhà rồi.', emoji: '✅', level: 'A2' },
  { id: 'v-perhaps', word: 'perhaps', ipa: '/pəˈhæps/', meaningVi: 'có lẽ', pos: 'adv', topic: 'grammar', example: 'Perhaps it will rain this afternoon.', exampleVi: 'Có lẽ chiều nay trời sẽ mưa.', emoji: '🤔', level: 'A2' },
  { id: 'v-several', word: 'several', ipa: '/ˈsevrəl/', meaningVi: 'vài / một số', pos: 'det', topic: 'grammar', example: 'She drew several colourful pictures.', exampleVi: 'Bạn ấy vẽ vài bức tranh đầy màu sắc.', emoji: '🔢', level: 'A2' },
  { id: 'v-instead', word: 'instead', ipa: '/ɪnˈsted/', meaningVi: 'thay vì', pos: 'adv', topic: 'grammar', example: 'We stayed home instead of going out.', exampleVi: 'Chúng tớ ở nhà thay vì đi ra ngoài.', emoji: '🔄', level: 'A2' },

  // === Cambridge A2 Flyers Expansion Pack (70+ more high-frequency words!) ===
  // Space & Technology
  { id: 'v-screen', word: 'screen', ipa: '/skriːn/', meaningVi: 'màn hình', pos: 'noun', topic: 'space', example: 'Look at the bright map on the screen.', exampleVi: 'Nhìn bản đồ sáng trên màn hình kìa.', emoji: '🖥️', level: 'A2' },
  { id: 'v-keyboard', word: 'keyboard', ipa: '/ˈkiːbɔːd/', meaningVi: 'bàn phím', pos: 'noun', topic: 'space', example: 'She typed the story on her keyboard.', exampleVi: 'Bạn ấy gõ câu chuyện trên bàn phím.', emoji: '⌨️', level: 'A2' },
  { id: 'v-wifi', word: 'online', ipa: '/ˌɒnˈlaɪn/', meaningVi: 'trực tuyến', pos: 'adj', topic: 'space', example: 'We practise English tests online.', exampleVi: 'Chúng tớ luyện đề tiếng Anh trực tuyến.', emoji: '🌐', level: 'A2' },
  { id: 'v-metal', word: 'metal', ipa: '/ˈmetl/', meaningVi: 'kim loại', pos: 'noun', topic: 'space', example: 'The robot is made of shiny metal.', exampleVi: 'Người máy được làm bằng kim loại sáng bóng.', emoji: '🔩', level: 'A2' },
  { id: 'v-plastic', word: 'plastic', ipa: '/ˈplæstɪk/', meaningVi: 'nhựa', pos: 'noun', topic: 'space', example: 'Recycle plastic bottles to help Earth.', exampleVi: 'Tái chế chai nhựa để bảo vệ Trái Đất.', emoji: '♻️', level: 'A2' },
  { id: 'v-silver', word: 'silver', ipa: '/ˈsɪlvə/', meaningVi: 'màu bạc / bạc', pos: 'adj', topic: 'space', example: 'He bought a silver rocket key-ring.', exampleVi: 'Cậu ấy mua móc khóa tên lửa màu bạc.', emoji: '🥈', level: 'A2' },
  { id: 'v-glass', word: 'glass', ipa: '/ɡlɑːs/', meaningVi: 'thủy tinh / cái ly', pos: 'noun', topic: 'space', example: 'Be careful, that box is made of glass.', exampleVi: 'Cẩn thận, chiếc hộp đó làm bằng thủy tinh.', emoji: '🥛', level: 'A2' },
  { id: 'v-future', word: 'future', ipa: '/ˈfjuːtʃə/', meaningVi: 'tương lai', pos: 'noun', topic: 'space', example: 'Maybe cars will fly in the future.', exampleVi: 'Có lẽ ô tô sẽ bay trong tương lai.', emoji: '🔮', level: 'A2' },

  // Jobs & Town Places
  { id: 'v-dentist', word: 'dentist', ipa: '/ˈdentɪst/', meaningVi: 'nha sĩ', pos: 'noun', topic: 'jobs', example: 'The dentist checked all my teeth.', exampleVi: 'Bác sĩ nha khoa kiểm tra hết răng cho tớ.', emoji: '🦷', level: 'A2' },
  { id: 'v-actor', word: 'actor', ipa: '/ˈæktə/', meaningVi: 'diễn viên', pos: 'noun', topic: 'jobs', example: 'The famous actor stood on the stage.', exampleVi: 'Diễn viên nổi tiếng đứng trên sân khấu.', emoji: '🎬', level: 'A2' },
  { id: 'v-artist', word: 'artist', ipa: '/ˈɑːtɪst/', meaningVi: 'họa sĩ', pos: 'noun', topic: 'jobs', example: 'The artist painted a sunny mountain.', exampleVi: 'Họa sĩ vẽ một ngọn núi ngập nắng.', emoji: '🎨', level: 'A2' },
  { id: 'v-designer', word: 'designer', ipa: '/dɪˈzaɪnə/', meaningVi: 'nhà thiết kế', pos: 'noun', topic: 'jobs', example: 'My aunt is a clever clothes designer.', exampleVi: 'Dì tớ là nhà thiết kế quần áo tài giỏi.', emoji: '👗', level: 'A2' },
  { id: 'v-singer', word: 'singer', ipa: '/ˈsɪŋə/', meaningVi: 'ca sĩ', pos: 'noun', topic: 'jobs', example: 'The singer smiled at the crowd.', exampleVi: 'Ca sĩ mỉm cười với khán giả.', emoji: '🎤', level: 'A2' },
  { id: 'v-waiter', word: 'waiter', ipa: '/ˈweɪtə/', meaningVi: 'nhân viên phục vụ', pos: 'noun', topic: 'jobs', example: 'The waiter brought us cold lemonade.', exampleVi: 'Anh phục vụ mang nước chanh mát cho tụi tớ.', emoji: '🍽️', level: 'A2' },
  { id: 'v-stadium', word: 'stadium', ipa: '/ˈsteɪdiəm/', meaningVi: 'sân vận động', pos: 'noun', topic: 'jobs', example: 'Thousands cheered inside the stadium.', exampleVi: 'Hàng nghìn người cổ vũ trong sân vận động.', emoji: '🏟️', level: 'A2' },
  { id: 'v-hotel', word: 'hotel', ipa: '/həʊˈtel/', meaningVi: 'khách sạn', pos: 'noun', topic: 'jobs', example: 'Our hotel is right next to the beach.', exampleVi: 'Khách sạn của tụi tớ ngay sát bãi biển.', emoji: '🏨', level: 'A2' },
  { id: 'v-postoffice', word: 'post office', ipa: '/ˈpəʊst ɒfɪs/', meaningVi: 'bưu điện', pos: 'noun', topic: 'jobs', example: 'Buy a stamp at the post office.', exampleVi: 'Mua tem ở bưu điện nhé.', emoji: '📮', level: 'A2' },
  { id: 'v-skyscraper', word: 'skyscraper', ipa: '/ˈskaɪskreɪpə/', meaningVi: 'tòa nhà chọc trời', pos: 'noun', topic: 'jobs', example: 'That city has many tall skyscrapers.', exampleVi: 'Thành phố đó có nhiều tòa nhà chọc trời.', emoji: '🏙️', level: 'A2' },

  // School & Study
  { id: 'v-subject', word: 'subject', ipa: '/ˈsʌbdʒɪkt/', meaningVi: 'môn học', pos: 'noun', topic: 'school', example: 'Science is my favourite school subject.', exampleVi: 'Khoa học là môn học tớ thích nhất.', emoji: '📘', level: 'A2' },
  { id: 'v-club', word: 'club', ipa: '/klʌb/', meaningVi: 'câu lạc bộ', pos: 'noun', topic: 'school', example: 'I joined the chess club on Fridays.', exampleVi: 'Tớ tham gia CLB cờ vua vào thứ Sáu.', emoji: '♟️', level: 'A2' },
  { id: 'v-project', word: 'project', ipa: '/ˈprɒdʒekt/', meaningVi: 'dự án / bài nhóm', pos: 'noun', topic: 'school', example: 'We made a space poster for our project.', exampleVi: 'Chúng tớ làm áp phích vũ trụ cho bài dự án.', emoji: '📊', level: 'A2' },
  { id: 'v-language', word: 'language', ipa: '/ˈlæŋɡwɪdʒ/', meaningVi: 'ngôn ngữ', pos: 'noun', topic: 'school', example: 'English is an international language.', exampleVi: 'Tiếng Anh là ngôn ngữ quốc tế.', emoji: '🗣️', level: 'A2' },
  { id: 'v-maths', word: 'maths', ipa: '/mæθs/', meaningVi: 'môn Toán', pos: 'noun', topic: 'school', example: 'Maths helps us solve tricky puzzles.', exampleVi: 'Môn Toán giúp ta giải các câu đố khó.', emoji: '➗', level: 'A2' },
  { id: 'v-rubber', word: 'rubber', ipa: '/ˈrʌbə/', meaningVi: 'cục tẩy (gôm)', pos: 'noun', topic: 'school', example: 'Can I borrow your rubber, please?', exampleVi: 'Cho tớ mượn cục tẩy của cậu nhé?', emoji: '🧽', level: 'A1' },
  { id: 'v-shelf', word: 'shelf', ipa: '/ʃelf/', meaningVi: 'giá / kệ sách', pos: 'noun', topic: 'school', example: 'Put the dictionary back on the shelf.', exampleVi: 'Cất từ điển lại lên giá sách nhé.', emoji: '🗄️', level: 'A2' },
  { id: 'v-whisper', word: 'whisper', ipa: '/ˈwɪspə/', meaningVi: 'nói thì thầm', pos: 'verb', topic: 'school', example: 'Please whisper inside the quiet library.', exampleVi: 'Hãy nói thì thầm trong thư viện yên tĩnh.', emoji: '🤫', level: 'A2' },

  // Travel & Holidays
  { id: 'v-rucksack', word: 'rucksack', ipa: '/ˈrʌksæk/', meaningVi: 'ba lô du lịch', pos: 'noun', topic: 'travel', example: 'He packed a map inside his rucksack.', exampleVi: 'Cậu ấy cất bản đồ trong ba lô.', emoji: '🎒', level: 'A2' },
  { id: 'v-timetable2', word: 'ticket', ipa: '/ˈtɪkɪt/', meaningVi: 'vé (tàu/xe/bảo tàng)', pos: 'noun', topic: 'travel', example: 'Keep your train ticket in your pocket.', exampleVi: 'Giữ vé tàu trong túi áo nhé.', emoji: '🎫', level: 'A1' },
  { id: 'v-taxi', word: 'taxi', ipa: '/ˈtæksi/', meaningVi: 'xe taxi', pos: 'noun', topic: 'travel', example: 'We took a yellow taxi to the station.', exampleVi: 'Chúng tớ bắt taxi vàng ra ga.', emoji: '🚕', level: 'A2' },
  { id: 'v-traffic', word: 'traffic', ipa: '/ˈtræfɪk/', meaningVi: 'giao thông', pos: 'noun', topic: 'travel', example: 'The traffic is busy in the morning.', exampleVi: 'Giao thông buổi sáng rất đông đúc.', emoji: '🚦', level: 'A2' },
  { id: 'v-railway', word: 'railway', ipa: '/ˈreɪlweɪ/', meaningVi: 'đường sắt', pos: 'noun', topic: 'travel', example: 'Our house is near the old railway.', exampleVi: 'Nhà tụi tớ gần đường sắt cũ.', emoji: '🛤️', level: 'A2' },
  { id: 'v-corner', word: 'corner', ipa: '/ˈkɔːnə/', meaningVi: 'góc đường / góc phòng', pos: 'noun', topic: 'travel', example: 'Turn left at the corner by the café.', exampleVi: 'Rẽ trái ở góc đường gần quán cà phê.', emoji: '↪️', level: 'A2' },
  { id: 'v-path', word: 'path', ipa: '/pɑːθ/', meaningVi: 'lối đi / con đường nhỏ', pos: 'noun', topic: 'travel', example: 'Follow the forest path to the lake.', exampleVi: 'Đi theo lối mòn trong rừng tới hồ.', emoji: '🚶', level: 'A2' },
  { id: 'v-postcard', word: 'postcard', ipa: '/ˈpəʊstkɑːd/', meaningVi: 'bưu thiếp', pos: 'noun', topic: 'travel', example: 'She sent Grandma a beach postcard.', exampleVi: 'Bạn ấy gửi bà tấm bưu thiếp bãi biển.', emoji: '💌', level: 'A2' },
  { id: 'v-camp', word: 'campfire', ipa: '/ˈkæmpfaɪə/', meaningVi: 'lửa trại', pos: 'noun', topic: 'travel', example: 'We sang songs around the warm campfire.', exampleVi: 'Chúng tớ hát quanh đống lửa trại ấm áp.', emoji: '🔥', level: 'A2' },
  { id: 'v-compass', word: 'compass', ipa: '/ˈkʌmpəs/', meaningVi: 'la bàn', pos: 'noun', topic: 'travel', example: 'A compass always points north.', exampleVi: 'La bàn luôn chỉ về hướng Bắc.', emoji: '🧭', level: 'A2' },

  // Food & Health
  { id: 'v-butter', word: 'butter', ipa: '/ˈbʌtə/', meaningVi: 'bơ', pos: 'noun', topic: 'food', example: 'Put a little butter on the warm bread.', exampleVi: 'Phết một ít bơ lên bánh mì nóng.', emoji: '🧈', level: 'A2' },
  { id: 'v-jam', word: 'jam', ipa: '/dʒæm/', meaningVi: 'mứt', pos: 'noun', topic: 'food', example: 'I love toast with strawberry jam.', exampleVi: 'Tớ thích bánh mì nướng với mứt dâu.', emoji: '🍓', level: 'A2' },
  { id: 'v-salt', word: 'salt', ipa: '/sɔːlt/', meaningVi: 'muối', pos: 'noun', topic: 'food', example: 'Could you pass me the salt, please?', exampleVi: 'Cho tớ xin lọ muối với được không?', emoji: '🧂', level: 'A2' },
  { id: 'v-pepper', word: 'pepper', ipa: '/ˈpepə/', meaningVi: 'hạt tiêu / ớt chuông', pos: 'noun', topic: 'food', example: 'Dad added red pepper to the soup.', exampleVi: 'Bố thêm ớt chuông đỏ vào súp.', emoji: '🫑', level: 'A2' },
  { id: 'v-spoon', word: 'spoon', ipa: '/spuːn/', meaningVi: 'cái thìa / muỗng', pos: 'noun', topic: 'food', example: 'Stir the hot honey tea with a spoon.', exampleVi: 'Khuấy trà mật ong nóng bằng thìa nhé.', emoji: '🥄', level: 'A2' },
  { id: 'v-knife', word: 'knife', ipa: '/naɪf/', meaningVi: 'con dao', pos: 'noun', topic: 'food', example: 'Use a knife carefully to cut the cake.', exampleVi: 'Dùng dao cẩn thận khi cắt bánh nhé.', emoji: '🔪', level: 'A2' },
  { id: 'v-fork', word: 'fork', ipa: '/fɔːk/', meaningVi: 'cái nĩa', pos: 'noun', topic: 'food', example: 'Put the fork on the left side.', exampleVi: 'Đặt cái nĩa ở bên trái nhé.', emoji: '🍴', level: 'A2' },
  { id: 'v-stomach', word: 'stomach-ache', ipa: '/ˈstʌmək eɪk/', meaningVi: 'đau bụng', pos: 'noun', topic: 'food', example: 'He ate too many sweets and got a stomach-ache.', exampleVi: 'Cậu ấy ăn quá nhiều kẹo nên bị đau bụng.', emoji: '🤒', level: 'A2' },
  { id: 'v-cereal', word: 'cereal', ipa: '/ˈsɪəriəl/', meaningVi: 'ngũ cốc', pos: 'noun', topic: 'food', example: 'I eat cereal with cold milk at seven.', exampleVi: 'Tớ ăn ngũ cốc với sữa lạnh lúc 7 giờ.', emoji: '🥣', level: 'A2' },
  { id: 'v-fridge', word: 'fridge', ipa: '/frɪdʒ/', meaningVi: 'tủ lạnh', pos: 'noun', topic: 'food', example: 'Keep the orange juice in the fridge.', exampleVi: 'Để nước cam trong tủ lạnh nhé.', emoji: '🧊', level: 'A2' },

  // Nature & Animals
  { id: 'v-eagle', word: 'eagle', ipa: '/ˈiːɡl/', meaningVi: 'đại bàng', pos: 'noun', topic: 'nature', example: 'An eagle flew high above the hills.', exampleVi: 'Con đại bàng bay cao trên những ngọn đồi.', emoji: '🦅', level: 'A2' },
  { id: 'v-swan', word: 'swan', ipa: '/swɒn/', meaningVi: 'thiên nga', pos: 'noun', topic: 'nature', example: 'Two white swans swam across the lake.', exampleVi: 'Hai con thiên nga trắng bơi qua hồ.', emoji: '🦢', level: 'A2' },
  { id: 'v-tortoise', word: 'tortoise', ipa: '/ˈtɔːtəs/', meaningVi: 'con rùa cạn', pos: 'noun', topic: 'nature', example: 'A tortoise walks very slowly.', exampleVi: 'Con rùa cạn đi rất chậm.', emoji: '🐢', level: 'A2' },
  { id: 'v-beetle', word: 'beetle', ipa: '/ˈbiːtl/', meaningVi: 'bọ cánh cứng', pos: 'noun', topic: 'nature', example: 'We spotted a shiny green beetle.', exampleVi: 'Tụi tớ thấy một con bọ cánh cứng xanh óng.', emoji: '🪲', level: 'A2' },
  { id: 'v-wing', word: 'wing', ipa: '/wɪŋ/', meaningVi: 'đôi cánh', pos: 'noun', topic: 'nature', example: 'That butterfly has spotted orange wings.', exampleVi: 'Con bướm đó có đôi cánh cam chấm bi.', emoji: '🪽', level: 'A2' },
  { id: 'v-feather', word: 'feather', ipa: '/ˈfeðə/', meaningVi: 'lông vũ', pos: 'noun', topic: 'nature', example: 'I found a soft blue feather in the park.', exampleVi: 'Tớ tìm thấy một chiếc lông vũ xanh mềm.', emoji: '🪶', level: 'A2' },
  { id: 'v-stream', word: 'stream', ipa: '/striːm/', meaningVi: 'con suối', pos: 'noun', topic: 'nature', example: 'Clear water ran down the little stream.', exampleVi: 'Dòng nước trong chảy qua con suối nhỏ.', emoji: '💧', level: 'A2' },
  { id: 'v-lightning', word: 'lightning', ipa: '/ˈlaɪtnɪŋ/', meaningVi: 'tia chớp / sét', pos: 'noun', topic: 'nature', example: 'Flash! We saw lightning in the storm.', exampleVi: 'Loé sáng! Chúng tớ thấy tia chớp trong bão.', emoji: '⚡', level: 'A2' },
  { id: 'v-island', word: 'island', ipa: '/ˈaɪlənd/', meaningVi: 'hòn đảo', pos: 'noun', topic: 'nature', example: 'They sailed to a quiet sunny island.', exampleVi: 'Họ chèo thuyền tới một hòn đảo yên bình.', emoji: '🏝️', level: 'A2' },
  { id: 'v-shell', word: 'shell', ipa: '/ʃel/', meaningVi: 'vỏ sò', pos: 'noun', topic: 'nature', example: 'She collected shiny shells on the sand.', exampleVi: 'Bạn ấy nhặt vỏ sò óng ánh trên bãi cát.', emoji: '🐚', level: 'A2' },

  // Sports, Music & Clothes
  { id: 'v-golf', word: 'golf', ipa: '/ɡɒlf/', meaningVi: 'môn đánh gôn', pos: 'noun', topic: 'sports', example: 'Grandpa plays golf on sunny Sundays.', exampleVi: 'Ông chơi gôn vào các Chủ nhật nắng đẹp.', emoji: '⛳', level: 'A2' },
  { id: 'v-volleyball', word: 'volleyball', ipa: '/ˈvɒlibɔːl/', meaningVi: 'bóng chuyền', pos: 'noun', topic: 'sports', example: 'We played volleyball on the beach.', exampleVi: 'Tụi tớ chơi bóng chuyền trên bãi biển.', emoji: '🏐', level: 'A2' },
  { id: 'v-ski', word: 'ski', ipa: '/skiː/', meaningVi: 'trượt tuyết (2 ván)', pos: 'verb', topic: 'sports', example: 'Would you like to learn how to ski?', exampleVi: 'Cậu có muốn học trượt tuyết không?', emoji: '⛷️', level: 'A2' },
  { id: 'v-drum', word: 'drum', ipa: '/drʌm/', meaningVi: 'cái trống', pos: 'noun', topic: 'sports', example: 'He played the drum loudly in the band.', exampleVi: 'Cậu ấy đánh trống rất vang trong ban nhạc.', emoji: '🥁', level: 'A2' },
  { id: 'v-stage', word: 'stage', ipa: '/steɪdʒ/', meaningVi: 'sân khấu', pos: 'noun', topic: 'sports', example: 'All the children stood on the stage.', exampleVi: 'Tất cả các bạn nhỏ đều đứng trên sân khấu.', emoji: '🎪', level: 'A2' },
  { id: 'v-pyjamas', word: 'pyjamas', ipa: '/pəˈdʒɑːməz/', meaningVi: 'đồ ngủ (pijama)', pos: 'noun', topic: 'sports', example: 'Put on your warm striped pyjamas.', exampleVi: 'Mặc bộ đồ ngủ kẻ sọc ấm áp vào nhé.', emoji: '🛌', level: 'A2' },
  { id: 'v-belt', word: 'belt', ipa: '/belt/', meaningVi: 'dây thắt lưng', pos: 'noun', topic: 'sports', example: 'Dad wore a brown leather belt.', exampleVi: 'Bố đeo một chiếc thắt lưng da màu nâu.', emoji: '👖', level: 'A2' },
  { id: 'v-pocket', word: 'pocket', ipa: '/ˈpɒkɪt/', meaningVi: 'túi áo / túi quần', pos: 'noun', topic: 'sports', example: 'My key is safe inside my jacket pocket.', exampleVi: 'Chìa khóa nằm an toàn trong túi áo khoác.', emoji: '🧥', level: 'A2' },
  { id: 'v-necklace', word: 'necklace', ipa: '/ˈnekləs/', meaningVi: 'vòng cổ', pos: 'noun', topic: 'sports', example: 'Mum wore a pretty shell necklace.', exampleVi: 'Mẹ đeo một chiếc vòng cổ vỏ sò xinh.', emoji: '📿', level: 'A2' },
  { id: 'v-chess', word: 'chess', ipa: '/tʃes/', meaningVi: 'cờ vua', pos: 'noun', topic: 'sports', example: 'Chess is a game for clever thinkers.', exampleVi: 'Cờ vua là trò chơi cho người tư duy giỏi.', emoji: '♟️', level: 'A2' },

  // Adjectives & Essential Verbs for R&W Part 3, 4, 6
  { id: 'v-surprised', word: 'surprised', ipa: '/səˈpraɪzd/', meaningVi: 'ngạc nhiên', pos: 'adj', topic: 'grammar', example: 'He was surprised to see a dolphin.', exampleVi: 'Cậu ấy ngạc nhiên khi thấy một chú cá heo.', emoji: '😲', level: 'A2' },
  { id: 'v-worried', word: 'worried', ipa: '/ˈwʌrid/', meaningVi: 'lo lắng', pos: 'adj', topic: 'grammar', example: 'Don’t be worried about the test!', exampleVi: 'Đừng lo lắng về bài kiểm tra nhé!', emoji: '😟', level: 'A2' },
  { id: 'v-brilliant', word: 'brilliant', ipa: '/ˈbrɪliənt/', meaningVi: 'tuyệt vời / xuất sắc', pos: 'adj', topic: 'grammar', example: 'That was a brilliant idea!', exampleVi: 'Đó là một ý tưởng tuyệt vời!', emoji: '💡', level: 'A2' },
  { id: 'v-unusual', word: 'unusual', ipa: '/ʌnˈjuːʒuəl/', meaningVi: 'khác thường / độc đáo', pos: 'adj', topic: 'grammar', example: 'They saw an unusual purple bird.', exampleVi: 'Họ nhìn thấy một con chim tím rất lạ.', emoji: '🦚', level: 'A2' },
  { id: 'v-noisy', word: 'noisy', ipa: '/ˈnɔɪzi/', meaningVi: 'ồn ào', pos: 'adj', topic: 'grammar', example: 'The playground is noisy at lunchtime.', exampleVi: 'Sân trường rất ồn vào giờ ăn trưa.', emoji: '🔊', level: 'A2' },
  { id: 'v-heavy', word: 'heavy', ipa: '/ˈhevi/', meaningVi: 'nặng', pos: 'adj', topic: 'grammar', example: 'My school bag feels very heavy today.', exampleVi: 'Cặp sách hôm nay nặng quá.', emoji: '🏋️', level: 'A2' },
  { id: 'v-believe', word: 'believe', ipa: '/bɪˈliːv/', meaningVi: 'tin tưởng', pos: 'verb', topic: 'grammar', example: 'I can’t believe we won the prize!', exampleVi: 'Tớ không thể tin chúng mình giành giải!', emoji: '🤩', level: 'A2' },
  { id: 'v-remember', word: 'remember', ipa: '/rɪˈmembə/', meaningVi: 'nhớ', pos: 'verb', topic: 'grammar', example: 'Remember to bring your passport.', exampleVi: 'Nhớ mang theo hộ chiếu nhé.', emoji: '🧠', level: 'A2' },
  { id: 'v-during', word: 'during', ipa: '/ˈdjʊərɪŋ/', meaningVi: 'trong suốt (lúc)', pos: 'prep', topic: 'grammar', example: 'It rained during our camping trip.', exampleVi: 'Trời mưa trong suốt chuyến cắm trại.', emoji: '⏳', level: 'A2' },
  { id: 'v-until', word: 'until', ipa: '/ənˈtɪl/', meaningVi: 'cho đến khi', pos: 'prep', topic: 'grammar', example: 'Wait here until the rain stops.', exampleVi: 'Chờ ở đây cho đến khi tạnh mưa nhé.', emoji: '🛑', level: 'A2' },
  ...VOCAB_EXPANSION,
  ...VOCAB_EXPANSION_2,
];
