// Lĩnh vực: [tên tiếng Việt, tên tiếng Anh, mô tả, màu trên đồ thị]
const FD={
sla:["Thụ đắc ngôn ngữ hai","Second language acquisition","Người học hình thành và phát triển ngôn ngữ thứ hai ra sao, và vì sao kết quả khác nhau.","#7c5cff"],
met:["Phương pháp giảng dạy","Methodology","Các đường hướng, phương pháp và quy trình dạy tiếng Anh.","#2f7de1"],
cla:["Quản lý và tương tác lớp học","Classroom management and interaction","Lời nói của giáo viên, câu hỏi, hoạt động nhóm và nền nếp lớp học.","#e8623d"],
pla:["Lập kế hoạch bài dạy","Planning","Viết mục tiêu và sắp xếp hoạt động cho một bài hay một chuỗi bài.","#8d9b1f"],
ski:["Kỹ năng và từ vựng","Skills and vocabulary","Nghe, nói, đọc, viết và việc học từ vựng.","#0fa3a3"],
lan:["Phân tích ngôn ngữ","Language analysis","Ngữ pháp chức năng, kết hợp từ và tổ chức văn bản tiếng Anh.","#1d9e5f"],
mor:["Hình vị và cấu tạo từ","Morphology","Cấu trúc bên trong của từ, cách tạo từ và việc thụ đắc hình vị.","#d9480f"],
gra:["Ngữ pháp","Grammar and syntax","Từ loại, cấu trúc câu, thì, thể và việc dạy ngữ pháp.","#0b7285"],
sem:["Ngữ nghĩa","Semantics","Nghĩa của từ và câu, quan hệ nghĩa, ẩn dụ và vai nghĩa.","#5e35b1"],
pho:["Âm vị và phát âm","Phonology and pronunciation","Hệ thống âm thanh tiếng Anh và việc dạy phát âm.","#e0508f"],
cur:["Chương trình đào tạo","Curriculum","Phân tích nhu cầu, thiết kế và đánh giá chương trình.","#d99100"],
mat:["Phát triển học liệu","Materials development","Đánh giá, điều chỉnh và biên soạn học liệu.","#a86a2c"],
ass:["Kiểm tra đánh giá","Assessment","Độ giá trị, độ tin cậy, chấm điểm và đánh giá vì sự tiến bộ.","#c93a3a"],
pra:["Ngữ dụng và diễn ngôn","Pragmatics and discourse","Nghĩa trong ngữ cảnh, hành động ngôn từ và thể loại.","#4aa8d8"],
int:["Liên văn hóa và tiếng Anh toàn cầu","Interculturality and Global Englishes","Văn hóa, bản sắc, quyền lực và các biến thể tiếng Anh.","#b04ec7"],
soc:["Xã hội ngôn ngữ và chính sách","Sociolinguistics and language policy","Biến thể, chuẩn mực, đa ngữ và chính sách ngôn ngữ.","#8b3f7f"],
psl:["Tâm lý ngôn ngữ","Psycholinguistics","Cách ngôn ngữ được lưu trữ, xử lý và học trong tâm trí.","#4f7cac"],
cor:["Ngôn ngữ học khối liệu","Corpus linguistics","Dùng dữ liệu văn bản lớn để nghiên cứu và dạy ngôn ngữ.","#5f7f1f"],
yle:["Tiếng Anh cho thiếu nhi","Young learners","Dạy và đánh giá người học tuổi mầm non và tiểu học.","#f08a24"],
dig:["Năng lực số và AI","Digital and AI literacies","Công nghệ, AI và năng lực cần có để dùng chúng trong dạy học.","#3c5bd0"],
tea:["Phát triển giáo viên","Teacher development","Nhận thức, chiêm nghiệm và học tập nghề nghiệp của giáo viên.","#6f8f3a"],
psy:["Tâm lý học giáo dục","Educational psychology","Động cơ, trí nhớ, tự điều chỉnh và niềm tin của người học.","#c2607a"],
res:["Phương pháp nghiên cứu","Research methodology","Thiết kế, đo lường, phân tích và chất lượng nghiên cứu.","#7a7f8c"]};
const D=Object.fromEntries(Object.entries(FD).map(([k,v])=>[k,v[0]]));
// Lĩnh vực phụ (x) và tên khác (a) của mục từ
const EX={
"comprehensible-input":{a:["i + 1","Input hypothesis"]},"interaction-hypothesis":{x:["cla"],a:["Negotiation of meaning"]},"output-hypothesis":{a:["Pushed output","Languaging"]},"noticing-hypothesis":{a:["Noticing"]},
"explicit-implicit-knowledge":{a:["Interface hypothesis","Explicit knowledge","Implicit knowledge"]},"skill-acquisition":{x:["psy"],a:["Automatization","Proceduralization"]},"corrective-feedback":{x:["cla","ass"],a:["Recast","Uptake"]},
"cdst":{a:["CDST","Dynamic systems theory"]},"zpd":{x:["psy"],a:["ZPD"]},"scaffolding":{x:["met","psy"]},"l2mss":{x:["psy"],a:["L2MSS","Ideal L2 self"]},"wtc":{x:["psy"],a:["WTC"]},"language-anxiety":{x:["psy"],a:["FLCAS"]},"engagement":{x:["psy"]},
"communicative-competence":{x:["ass","pra"],a:["Discourse competence","Strategic competence"]},"clt":{a:["CLT"]},"task":{x:["pla"]},"tblt":{x:["cur"],a:["TBLT"]},"focus-on-form":{x:["sla"],a:["FonF","Focus on formS"]},"ppp":{x:["pla"],a:["PPP"]},"cognition-hypothesis":{x:["sla"],a:["Trade-off hypothesis","CAF"]},"postmethod":{x:["tea"]},"clil":{x:["cur"],a:["CLIL","4Cs"]},"emi":{x:["cur"],a:["EMI"]},"pbl":{a:["PBL"]},
"argument-based-validation":{a:["Validity argument"]},"rater-effects":{a:["Halo effect","MFRM"]},"washback":{x:["cur"],a:["Backwash"]},"feedback-literacy":{x:["psy"]},"self-assessment":{x:["psy"]},"assessment-literacy":{x:["tea"],a:["LAL"]},"dynamic-assessment":{x:["sla"]},"authenticity":{x:["mat"],a:["Authentic materials"]},"cefr":{x:["cur"],a:["CEFR"]},"vstep":{a:["VSTEP","KNLNNVN"]},"standard-setting":{a:["Cut score"]},"formative-assessment":{a:["Assessment for learning"]},"reliability":{x:["res"]},"validity":{x:["res"]},"construct":{x:["res"]},
"icc":{a:["ICC"]},"elf":{a:["ELF"]},"global-englishes":{a:["World Englishes","Global Englishes","Three circles"]},"translanguaging":{x:["cla"]},"code-switching":{x:["cla"]},"investment":{x:["sla"]},"linguistic-relativity":{a:["Sapir–Whorf hypothesis"]},"symbolic-competence":{x:["pra"]},
"implicature":{a:["Cooperative Principle","Grice’s maxims"]},"speech-act":{a:["Illocutionary force"]},"politeness":{x:["int"],a:["Face"]},"pragmatic-competence":{x:["sla"],a:["Pragmatic failure"]},"genre":{x:["ski"],a:["CARS model"]},
"ai-literacy":{x:["tea"]},"ai-cft":{x:["tea"]},"tpack":{x:["tea"],a:["TPACK"]},"awe":{x:["ass","ski"],a:["AWE"]},"genai-feedback":{x:["ass","ski"]},"pck":{a:["PCK"]},"cop":{a:["CoP"]},"operationalization":{x:["ass"]},"cronbach-alpha":{x:["ass"]},"thematic-analysis":{a:["Reflexive TA"]},"trustworthiness":{a:["Member checking"]}};
