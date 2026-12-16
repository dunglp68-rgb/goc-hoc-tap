/* DỮ LIỆU BÀI HỌC — NHÓM 1: TIỂU HỌC (15 bài)
   Cấu trúc mỗi bài:
   id, g (nhóm 1-5), lv (mức độ), t (tên tiếng Việt), te (tên tiếng Anh), d (mô tả),
   s: [[câu tiếng Anh, nghĩa tiếng Việt, ghi chú (không bắt buộc)], ...]
   v: [[từ/cụm từ, nghĩa], ...]
   q: [[câu hỏi, đáp án], ...]
   Phiên âm được tạo tự động từ từ điển phát âm (js/tu-dien.js). */
window.LESSONS = window.LESSONS || [];
window.LESSONS.push(
{
  id: "g1-01", g: 1, lv: "Dễ",
  t: "Chào bạn ở trường", te: "Hello at School",
  d: "Chào hỏi, nói tên, tuổi và lớp học của mình.",
  s: [
    ["Hello! My name is Lan.", "Xin chào! Mình tên là Lan."],
    ["What is your name?", "Bạn tên là gì?", "Hỏi tên: What is your name? Trả lời: My name is ..."],
    ["My name is Nam.", "Mình tên là Nam."],
    ["Nice to meet you, Nam.", "Rất vui được gặp bạn, Nam.", "Câu nói khi gặp ai lần đầu."],
    ["Nice to meet you too.", "Mình cũng rất vui được gặp bạn.", "Thêm 'too' ở cuối để đáp lại: 'cũng vậy'."],
    ["How old are you?", "Bạn bao nhiêu tuổi?"],
    ["I am eight years old.", "Mình tám tuổi.", "Nói tuổi: I am + số + years old."],
    ["I am in class three A.", "Mình học lớp 3A."],
    ["This is my teacher, Miss Hoa.", "Đây là cô giáo của mình, cô Hoa.", "Giới thiệu người khác: This is + người."],
    ["Good morning, Miss Hoa!", "Chúng em chào cô Hoa ạ! (buổi sáng)"]
  ],
  v: [["hello", "xin chào"], ["name", "tên"], ["nice to meet you", "rất vui được gặp bạn"], ["how old", "bao nhiêu tuổi"], ["years old", "tuổi"], ["class", "lớp học"], ["teacher", "giáo viên"], ["good morning", "chào buổi sáng"]],
  q: [["What is the girl's name?", "Her name is Lan."], ["How old is Nam?", "He is eight years old."], ["Who is Miss Hoa?", "She is their teacher."]]
},
{
  id: "g1-02", g: 1, lv: "Dễ",
  t: "Gia đình em", te: "My Family",
  d: "Giới thiệu các thành viên trong gia đình và công việc của họ.",
  s: [
    ["This is my family.", "Đây là gia đình em."],
    ["There are five people in my family.", "Gia đình em có năm người.", "There are + số nhiều: có ..."],
    ["This is my father. He is a doctor.", "Đây là bố em. Bố là bác sĩ."],
    ["This is my mother. She is a teacher.", "Đây là mẹ em. Mẹ là giáo viên."],
    ["I have an older brother and a little sister.", "Em có một anh trai và một em gái.", "Dùng 'an' trước từ bắt đầu bằng nguyên âm: an older brother."],
    ["My brother is twelve years old.", "Anh trai em mười hai tuổi."],
    ["My sister is three. She is very cute.", "Em gái em ba tuổi. Em ấy rất dễ thương."],
    ["My grandparents live with us.", "Ông bà sống cùng gia đình em."],
    ["We have dinner together every evening.", "Cả nhà em ăn tối cùng nhau mỗi buổi tối."],
    ["I love my family very much.", "Em rất yêu gia đình mình."]
  ],
  v: [["family", "gia đình"], ["father", "bố"], ["mother", "mẹ"], ["older brother", "anh trai"], ["little sister", "em gái"], ["grandparents", "ông bà"], ["together", "cùng nhau"], ["cute", "dễ thương"]],
  q: [["How many people are there in the family?", "There are five people."], ["What does the father do?", "He is a doctor."], ["Who lives with the family?", "The grandparents live with them."]]
},
{
  id: "g1-03", g: 1, lv: "Dễ",
  t: "Trong lớp học", te: "In My Classroom",
  d: "Gọi tên đồ dùng học tập và nói chúng ở đâu.",
  s: [
    ["This is my classroom.", "Đây là lớp học của em."],
    ["It is big and bright.", "Lớp học rộng và sáng sủa."],
    ["There is a board on the wall.", "Có một cái bảng trên tường.", "There is + một vật (số ít): có một ..."],
    ["What is this? It is a pencil.", "Đây là cái gì? Đó là một cái bút chì."],
    ["Is this your ruler? Yes, it is.", "Đây có phải thước kẻ của bạn không? Vâng, đúng rồi."],
    ["My books are in my school bag.", "Sách của em ở trong cặp sách."],
    ["Can I borrow your eraser, please?", "Cho mình mượn cục tẩy được không?", "Can I + động từ, please? = xin phép làm gì một cách lịch sự."],
    ["Sure. Here you are.", "Được chứ. Của bạn đây."],
    ["Please open your books to page ten.", "Các em mở sách trang mười nhé."],
    ["Thank you, teacher.", "Chúng em cảm ơn cô ạ."]
  ],
  v: [["classroom", "lớp học"], ["board", "cái bảng"], ["wall", "bức tường"], ["pencil", "bút chì"], ["ruler", "thước kẻ"], ["school bag", "cặp sách"], ["borrow", "mượn"], ["eraser", "cục tẩy"], ["here you are", "của bạn đây (khi đưa đồ)"]],
  q: [["What is on the wall?", "There is a board on the wall."], ["Where are the books?", "They are in the school bag."], ["What does the child want to borrow?", "An eraser."]]
},
{
  id: "g1-04", g: 1, lv: "Dễ",
  t: "Sở thích của em", te: "My Hobbies",
  d: "Nói về những việc mình thích làm lúc rảnh.",
  s: [
    ["What do you like to do in your free time?", "Lúc rảnh bạn thích làm gì?"],
    ["I like drawing pictures.", "Mình thích vẽ tranh.", "like + V-ing: thích làm gì."],
    ["I also like riding my bike.", "Mình cũng thích đạp xe."],
    ["My best friend likes singing.", "Bạn thân của mình thích hát.", "Chủ ngữ số ít (he, she, my friend) thì động từ thêm -s: likes."],
    ["She sings very well.", "Bạn ấy hát rất hay."],
    ["Do you like playing football?", "Bạn có thích đá bóng không?"],
    ["Yes, I do. I play every Sunday.", "Có. Mình đá bóng vào mỗi Chủ nhật."],
    ["I don't like watching TV much.", "Mình không thích xem tivi lắm."],
    ["Reading books is fun too.", "Đọc sách cũng vui nữa."],
    ["Let's play together after school!", "Tan học mình cùng chơi nhé!", "Let's + động từ: rủ cùng làm."]
  ],
  v: [["free time", "thời gian rảnh"], ["drawing", "vẽ"], ["picture", "bức tranh"], ["ride a bike", "đạp xe"], ["best friend", "bạn thân"], ["singing", "hát"], ["play football", "đá bóng"], ["after school", "sau giờ học"]],
  q: [["What does the child like doing?", "Drawing pictures and riding a bike."], ["What does the best friend like?", "She likes singing."], ["When does the child play football?", "Every Sunday."]]
},
{
  id: "g1-05", g: 1, lv: "Dễ",
  t: "Một ngày của em", te: "My Day",
  d: "Kể các việc làm hằng ngày theo giờ.",
  s: [
    ["I get up at six o'clock.", "Em thức dậy lúc sáu giờ.", "Nói giờ: at + số + o'clock."],
    ["I brush my teeth and wash my face.", "Em đánh răng và rửa mặt."],
    ["I have breakfast with my family.", "Em ăn sáng cùng gia đình."],
    ["I go to school at seven.", "Em đi học lúc bảy giờ."],
    ["School starts at half past seven.", "Trường vào học lúc bảy rưỡi.", "half past seven = 7 giờ 30."],
    ["I have lunch at school.", "Em ăn trưa ở trường."],
    ["I go home at four in the afternoon.", "Em về nhà lúc bốn giờ chiều."],
    ["In the evening, I do my homework.", "Buổi tối, em làm bài tập về nhà."],
    ["I go to bed at nine o'clock.", "Em đi ngủ lúc chín giờ."],
    ["Good night, Mom and Dad!", "Chúc bố mẹ ngủ ngon!"]
  ],
  v: [["get up", "thức dậy"], ["brush my teeth", "đánh răng"], ["breakfast", "bữa sáng"], ["lunch", "bữa trưa"], ["half past", "rưỡi (30 phút)"], ["homework", "bài tập về nhà"], ["go to bed", "đi ngủ"], ["good night", "chúc ngủ ngon"]],
  q: [["What time does the child get up?", "At six o'clock."], ["Where does the child have lunch?", "At school."], ["What does the child do in the evening?", "Does homework."]]
},
{
  id: "g1-06", g: 1, lv: "Dễ",
  t: "Con vật em thích", te: "Animals I Like",
  d: "Gọi tên con vật và tả chúng bằng tính từ đơn giản.",
  s: [
    ["I love animals.", "Em rất yêu động vật."],
    ["I have a dog. His name is Lu.", "Em có một con chó. Nó tên là Lu."],
    ["He is small and brown.", "Nó nhỏ và màu nâu."],
    ["He can run very fast.", "Nó chạy rất nhanh.", "can + động từ: có thể, biết làm gì."],
    ["My friend has a white cat.", "Bạn em có một con mèo trắng."],
    ["Cats like to sleep in the sun.", "Mèo thích ngủ dưới nắng."],
    ["At the zoo, I can see elephants and monkeys.", "Ở sở thú, em có thể thấy voi và khỉ."],
    ["Elephants are very big.", "Voi rất to."],
    ["Monkeys can climb trees.", "Khỉ biết leo cây."],
    ["What is your favorite animal?", "Con vật bạn thích nhất là gì?"]
  ],
  v: [["animal", "động vật"], ["dog", "con chó"], ["cat", "con mèo"], ["brown", "màu nâu"], ["run fast", "chạy nhanh"], ["zoo", "sở thú"], ["elephant", "con voi"], ["monkey", "con khỉ"], ["climb", "leo, trèo"], ["favorite", "yêu thích nhất"]],
  q: [["What is the dog's name?", "His name is Lu."], ["What color is the cat?", "It is white."], ["What can monkeys do?", "They can climb trees."]]
},
{
  id: "g1-07", g: 1, lv: "Dễ",
  t: "Đồ ăn thức uống", te: "Food and Drinks",
  d: "Nói món mình thích, hỏi và mời ăn uống lịch sự.",
  s: [
    ["I am hungry.", "Con đói rồi."],
    ["What would you like to eat?", "Con muốn ăn gì?", "What would you like ...? = hỏi lịch sự 'muốn gì'."],
    ["I would like some rice and chicken.", "Con muốn ăn cơm với thịt gà.", "I would like = tôi muốn (lịch sự hơn I want)."],
    ["Do you like vegetables?", "Con có thích rau không?"],
    ["Yes, I like carrots.", "Có, con thích cà rốt."],
    ["I am thirsty. Can I have some water?", "Con khát. Cho con xin ít nước được không?"],
    ["Would you like some orange juice?", "Con có muốn uống nước cam không?"],
    ["Yes, please.", "Dạ, có ạ."],
    ["Fruit is good for you.", "Trái cây tốt cho sức khỏe con."],
    ["This soup is delicious!", "Món canh này ngon quá!"]
  ],
  v: [["hungry", "đói"], ["thirsty", "khát"], ["rice", "cơm, gạo"], ["chicken", "thịt gà"], ["vegetables", "rau củ"], ["carrot", "cà rốt"], ["orange juice", "nước cam"], ["fruit", "trái cây"], ["delicious", "ngon"], ["yes, please", "vâng, có ạ (nhận lời mời)"]],
  q: [["What would the child like to eat?", "Some rice and chicken."], ["Does the child like vegetables?", "Yes, the child likes carrots."], ["What does the child want to drink first?", "Some water."]]
},
{
  id: "g1-08", g: 1, lv: "Dễ",
  t: "Thời tiết hôm nay", te: "Weather Today",
  d: "Hỏi và nói về thời tiết, chọn quần áo phù hợp.",
  s: [
    ["What is the weather like today?", "Hôm nay thời tiết thế nào?", "Mẫu câu hỏi thời tiết: What is the weather like?"],
    ["It is sunny and hot.", "Trời nắng và nóng."],
    ["Let's wear a hat.", "Mình đội mũ nhé."],
    ["Yesterday it was rainy.", "Hôm qua trời mưa.", "was: quá khứ của is."],
    ["I took my umbrella to school.", "Em mang ô đến trường."],
    ["In winter, it is cold in Ha Noi.", "Mùa đông, Hà Nội trời lạnh."],
    ["I wear a warm coat.", "Em mặc áo khoác ấm."],
    ["Spring is cool and nice.", "Mùa xuân mát mẻ và dễ chịu."],
    ["Look! There is a rainbow.", "Nhìn kìa! Có cầu vồng."],
    ["I like sunny days best.", "Em thích nhất những ngày nắng."]
  ],
  v: [["weather", "thời tiết"], ["sunny", "có nắng"], ["hot", "nóng"], ["rainy", "có mưa"], ["umbrella", "cái ô"], ["winter", "mùa đông"], ["cold", "lạnh"], ["coat", "áo khoác"], ["spring", "mùa xuân"], ["rainbow", "cầu vồng"]],
  q: [["What is the weather like today?", "It is sunny and hot."], ["What was the weather like yesterday?", "It was rainy."], ["What does the child wear in winter?", "A warm coat."]]
},
{
  id: "g1-09", g: 1, lv: "Dễ",
  t: "Sinh nhật em", te: "My Birthday",
  d: "Mời bạn dự sinh nhật, chúc mừng và cảm ơn.",
  s: [
    ["When is your birthday?", "Sinh nhật bạn vào ngày nào?"],
    ["My birthday is on the tenth of May.", "Sinh nhật mình vào ngày mười tháng Năm.", "Ngày tháng: on the + ngày + of + tháng."],
    ["Can you come to my party on Saturday?", "Thứ Bảy bạn đến dự tiệc của mình được không?"],
    ["Yes, I can. Thank you!", "Được chứ. Cảm ơn bạn!"],
    ["Happy birthday to you!", "Chúc mừng sinh nhật bạn!"],
    ["This is a present for you.", "Đây là quà tặng bạn."],
    ["Wow, a new storybook! Thank you so much.", "Ồ, một cuốn truyện mới! Cảm ơn bạn nhiều lắm."],
    ["You're welcome.", "Không có gì đâu."],
    ["Let's sing and eat the cake.", "Mình cùng hát và ăn bánh nhé."],
    ["Make a wish!", "Ước một điều đi!"]
  ],
  v: [["birthday", "sinh nhật"], ["party", "bữa tiệc"], ["happy birthday", "chúc mừng sinh nhật"], ["present", "món quà"], ["storybook", "truyện tranh, sách truyện"], ["you're welcome", "không có gì"], ["cake", "bánh ngọt"], ["make a wish", "ước một điều"]],
  q: [["When is the birthday?", "On the tenth of May."], ["What day is the party?", "On Saturday."], ["What is the present?", "A new storybook."]]
},
{
  id: "g1-10", g: 1, lv: "Dễ",
  t: "Ở công viên", te: "At the Park",
  d: "Rủ bạn đi chơi, nói về hoạt động và vị trí.",
  s: [
    ["Let's go to the park!", "Mình đi công viên đi!"],
    ["The park is near my house.", "Công viên ở gần nhà em."],
    ["There are many trees and flowers.", "Có nhiều cây và hoa."],
    ["Some children are playing on the swings.", "Vài bạn nhỏ đang chơi xích đu.", "are + V-ing: đang làm gì (thì hiện tại tiếp diễn)."],
    ["My dad is reading under a tree.", "Bố em đang đọc sách dưới gốc cây."],
    ["I am flying a kite with my brother.", "Em đang thả diều với anh trai."],
    ["Be careful! Don't run near the lake.", "Cẩn thận! Đừng chạy gần hồ.", "Don't + động từ: lời khuyên/cấm đoán."],
    ["Please put the rubbish in the bin.", "Hãy bỏ rác vào thùng nhé."],
    ["It is time to go home.", "Đến giờ về nhà rồi."],
    ["I had a great day!", "Hôm nay em vui lắm!"]
  ],
  v: [["park", "công viên"], ["near", "gần"], ["flower", "bông hoa"], ["swing", "xích đu"], ["under", "bên dưới"], ["fly a kite", "thả diều"], ["be careful", "cẩn thận"], ["lake", "hồ"], ["rubbish", "rác"], ["bin", "thùng rác"]],
  q: [["Where is the park?", "Near the child's house."], ["What is the dad doing?", "He is reading under a tree."], ["Where should people put rubbish?", "In the bin."]]
},
{
  id: "g1-11", g: 1, lv: "Dễ",
  t: "Đồ dùng học tập của em", te: "My School Things",
  d: "Gọi tên đồ dùng học tập, hỏi mượn và đưa đồ cho bạn.",
  s: [
    ["This is my school bag.", "Đây là cặp sách của em.", "This is + đồ vật ở gần: đây là ... ; school bag = cặp sách."],
    ["I have a pen and a pencil.", "Em có một cái bút mực và một cái bút chì.", "Dùng 'a' trước danh từ số ít; 'and' = và."],
    ["My ruler is long.", "Thước kẻ của em dài.", "my + đồ vật: ... của em; long = dài, short = ngắn."],
    ["Is this your eraser?", "Đây có phải cục tẩy của bạn không?", "Câu hỏi Yes/No: Is this your ...? Trả lời: Yes, it is. / No, it isn't."],
    ["Yes, it is. Thank you.", "Đúng rồi. Cảm ơn bạn.", "Trả lời ngắn khi đồng ý; Thank you = cảm ơn."],
    ["How many books do you have?", "Bạn có bao nhiêu quyển sách?", "How many + danh từ số nhiều: hỏi số lượng (đếm được)."],
    ["I have four books.", "Em có bốn quyển sách.", "Nhiều quyển thì thêm -s: book → books."],
    ["Can I borrow your crayons?", "Mình mượn bút sáp màu của bạn được không?", "Can I + động từ? dùng để xin phép; borrow = mượn."],
    ["Sure. Here you are.", "Được chứ. Của bạn đây.", "Here you are = của bạn đây (nói khi đưa đồ cho ai)."],
    ["Please put your books in your bag.", "Các con hãy cất sách vào cặp nhé.", "Câu yêu cầu lịch sự: Please + động từ; put ... in = cất ... vào."]
  ],
  v: [["school bag", "cặp sách"], ["pen", "bút mực"], ["pencil", "bút chì"], ["ruler", "thước kẻ"], ["eraser", "cục tẩy"], ["how many", "bao nhiêu"], ["borrow", "mượn"], ["crayons", "bút sáp màu"], ["here you are", "của bạn đây"]],
  q: [["What does the child have?", "A pen and a pencil."], ["How many books does the child have?", "Four books."], ["What does the child want to borrow?", "Crayons."]]
},
{
  id: "g1-12", g: 1, lv: "Dễ",
  t: "Màu sắc quanh em", te: "Colors Around Me",
  d: "Hỏi và nói màu sắc, màu yêu thích của mình.",
  s: [
    ["What color is it?", "Nó màu gì?", "Hỏi màu sắc: What color is it? (tiếng Anh-Anh viết 'colour')."],
    ["It is red.", "Nó màu đỏ.", "Trả lời màu: It is + màu."],
    ["The sky is blue.", "Bầu trời màu xanh dương.", "sky = bầu trời; blue = xanh dương."],
    ["The leaves are green.", "Những chiếc lá màu xanh lá.", "leaf (một chiếc lá) → leaves (nhiều lá); số nhiều dùng 'are'."],
    ["My cat is black and white.", "Con mèo của em màu đen và trắng.", "Nối hai màu bằng 'and'."],
    ["I like yellow.", "Em thích màu vàng.", "I like + màu/đồ vật: em thích ..."],
    ["What is your favorite color?", "Màu yêu thích của bạn là gì?", "favorite = yêu thích nhất."],
    ["My favorite color is pink.", "Màu yêu thích của em là màu hồng.", "Trả lời: My favorite color is + màu."],
    ["Look at the rainbow!", "Nhìn cầu vồng kìa!", "Look at + vật: nhìn ...; rainbow = cầu vồng."],
    ["It has seven colors.", "Nó có bảy màu.", "It has = nó có (dùng 'has' với it, he, she)."]
  ],
  v: [["color", "màu sắc"], ["red", "màu đỏ"], ["blue", "màu xanh dương"], ["green", "màu xanh lá"], ["black", "màu đen"], ["white", "màu trắng"], ["yellow", "màu vàng"], ["favorite", "yêu thích"], ["pink", "màu hồng"], ["rainbow", "cầu vồng"]],
  q: [["What color is the sky?", "It is blue."], ["What is the child's favorite color?", "Pink."], ["How many colors does the rainbow have?", "Seven colors."]]
},
{
  id: "g1-13", g: 1, lv: "Dễ",
  t: "Thói quen tốt mỗi ngày", te: "Good Habits Every Day",
  d: "Kể các việc làm hằng ngày từ sáng đến tối.",
  s: [
    ["I get up at six o'clock.", "Em thức dậy lúc sáu giờ.", "get up = thức dậy; at + giờ; o'clock = giờ đúng."],
    ["I brush my teeth every morning.", "Em đánh răng mỗi sáng.", "brush my teeth = đánh răng; tooth (1 cái răng) → teeth (nhiều răng)."],
    ["I wash my face with cold water.", "Em rửa mặt bằng nước lạnh.", "wash = rửa; with = bằng."],
    ["I eat breakfast with my family.", "Em ăn sáng cùng gia đình.", "with + người: cùng với ai; breakfast = bữa sáng."],
    ["I always wash my hands before meals.", "Em luôn rửa tay trước bữa ăn.", "always = luôn luôn, đứng trước động từ; before = trước."],
    ["I walk to school with my brother.", "Em đi bộ đến trường cùng anh trai.", "walk to school = đi bộ đến trường."],
    ["After school, I do my homework.", "Sau giờ học, em làm bài tập về nhà.", "do homework = làm bài tập về nhà (không nói 'make homework')."],
    ["I help my mother clean the house.", "Em giúp mẹ dọn nhà.", "help + người + động từ: giúp ai làm gì."],
    ["I read a book before bed.", "Em đọc sách trước khi đi ngủ.", "before bed = trước khi đi ngủ."],
    ["I go to bed at nine o'clock.", "Em đi ngủ lúc chín giờ.", "go to bed = đi ngủ."]
  ],
  v: [["get up", "thức dậy"], ["brush my teeth", "đánh răng"], ["wash", "rửa"], ["breakfast", "bữa sáng"], ["always", "luôn luôn"], ["before", "trước, trước khi"], ["homework", "bài tập về nhà"], ["clean", "dọn dẹp, lau chùi"], ["go to bed", "đi ngủ"]],
  q: [["What time does the child get up?", "At six o'clock."], ["What does the child do before meals?", "The child washes their hands."], ["What time does the child go to bed?", "At nine o'clock."]]
},
{
  id: "g1-14", g: 1, lv: "Dễ",
  t: "Hôm nay bạn thế nào?", te: "How Are You Today?",
  d: "Chào hỏi, hỏi thăm sức khỏe và nói về thời tiết nóng.",
  s: [
    ["Good afternoon, Minh!", "Chào buổi chiều, Minh!", "Good afternoon: lời chào từ sau 12 giờ trưa đến chiều."],
    ["Hi, Mai! How are you?", "Chào Mai! Bạn khỏe không?", "How are you? = bạn có khỏe không, bạn thế nào?"],
    ["I'm fine, thank you. And you?", "Mình khỏe, cảm ơn bạn. Còn bạn thì sao?", "Cách đáp quen thuộc; I'm = I am; And you? = còn bạn?"],
    ["I'm a little tired today.", "Hôm nay mình hơi mệt.", "a little = hơi, một chút; tired = mệt."],
    ["Why are you tired?", "Sao bạn mệt vậy?", "Why = tại sao, dùng để hỏi lý do."],
    ["Because it is very hot today.", "Vì hôm nay trời rất nóng.", "Because = vì (trả lời câu hỏi Why); hot = nóng."],
    ["Let's sit under the tree.", "Mình cùng ngồi dưới gốc cây nhé.", "Let's + động từ: rủ nhau cùng làm; under = ở dưới."],
    ["Here is some water for you.", "Đây là chút nước cho bạn.", "Here is ... for you: đây là ... cho bạn; some water = một ít nước."],
    ["Thank you. Now I feel better.", "Cảm ơn bạn. Giờ mình thấy khỏe hơn rồi.", "feel better = cảm thấy khá hơn."],
    ["Goodbye, Minh. See you tomorrow!", "Tạm biệt Minh. Hẹn gặp lại ngày mai!", "See you tomorrow = hẹn gặp lại ngày mai."]
  ],
  v: [["good afternoon", "chào buổi chiều"], ["how are you", "bạn khỏe không"], ["fine", "khỏe, ổn"], ["tired", "mệt"], ["why", "tại sao"], ["because", "vì"], ["hot", "nóng"], ["under", "ở dưới"], ["feel better", "thấy khỏe hơn"], ["see you tomorrow", "hẹn gặp ngày mai"]],
  q: [["Who is tired?", "Minh is tired."], ["Why is Minh tired?", "Because it is very hot."], ["What does Mai give Minh?", "Some water."]]
},
{
  id: "g1-15", g: 1, lv: "Dễ",
  t: "Về quê thăm ông bà", te: "A Visit to My Grandparents' Farm",
  d: "Kể về trang trại của ông bà, con vật và thời tiết.",
  s: [
    ["My grandparents live on a farm.", "Ông bà em sống ở một trang trại.", "grandparents = ông bà; live on a farm = sống ở trang trại."],
    ["We visit them every summer.", "Mỗi mùa hè nhà em đều về thăm ông bà.", "them = họ (đứng sau động từ); every summer = mỗi mùa hè."],
    ["There are many animals on the farm.", "Ở trang trại có nhiều con vật.", "There are many + danh từ số nhiều: có nhiều ..."],
    ["I can see cows, ducks and chickens.", "Em nhìn thấy bò, vịt và gà.", "can see = nhìn thấy được; liệt kê bằng dấu phẩy và 'and'."],
    ["The ducks are swimming in the pond.", "Những con vịt đang bơi dưới ao.", "are + V-ing: đang làm gì; pond = cái ao."],
    ["My grandfather feeds the chickens.", "Ông em cho gà ăn.", "feed = cho ăn; với he/she thì thêm -s: feeds."],
    ["My grandmother grows vegetables.", "Bà em trồng rau.", "grow = trồng; vegetables = rau củ."],
    ["It is sunny and windy today.", "Hôm nay trời nắng và có gió.", "Nói thời tiết: It is + sunny (nắng) / windy (có gió) / rainy (mưa)."],
    ["I fly a kite in the field.", "Em thả diều ngoài cánh đồng.", "fly a kite = thả diều; field = cánh đồng."],
    ["I love my grandparents very much.", "Em rất yêu ông bà.", "love ... very much = rất yêu."]
  ],
  v: [["grandparents", "ông bà"], ["farm", "trang trại"], ["cows", "những con bò"], ["ducks", "những con vịt"], ["chickens", "những con gà"], ["pond", "cái ao"], ["feeds", "cho ăn"], ["vegetables", "rau củ"], ["sunny", "nắng"], ["windy", "có gió"]],
  q: [["Where do the grandparents live?", "On a farm."], ["What are the ducks doing?", "They are swimming in the pond."], ["What does the grandmother grow?", "Vegetables."]]
}
);
