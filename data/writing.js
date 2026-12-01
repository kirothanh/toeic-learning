/* Writing practice data */
window.WRITING = {
theory: `
<h3>Cấu trúc bài thi TOEIC Writing (60 phút, thang 0–200)</h3>
<div class="table-wrap"><table>
<tr><th>Câu</th><th>Nhiệm vụ</th><th>Thời gian</th><th>Chấm theo</th></tr>
<tr><td>1–5</td><td>Viết <b>1 câu</b> mô tả bức tranh, bắt buộc dùng <b>2 từ cho sẵn</b></td><td>8 phút (cả 5 câu)</td><td>Ngữ pháp, dùng đúng 2 từ, liên quan tranh</td></tr>
<tr><td>6–7</td><td>Trả lời <b>email</b> theo yêu cầu (vd: hỏi 2 câu, đưa 1 đề xuất)</td><td>10 phút/email</td><td>Làm đủ yêu cầu, tổ chức, giọng văn lịch sự</td></tr>
<tr><td>8</td><td>Viết <b>bài luận nêu quan điểm</b> (≥ 300 từ)</td><td>30 phút</td><td>Lý do + ví dụ, tổ chức, ngữ pháp, từ vựng</td></tr>
</table></div>

<h3>🧩 Câu 1–5: Công thức an toàn</h3>
<ul>
<li>Dùng <b>hiện tại tiếp diễn</b>: <i>The woman <u>is handing</u> a document to the man.</i></li>
<li>Bị động tiếp diễn cho đồ vật: <i>Boxes <u>are being loaded</u> onto a truck.</i></li>
<li>Có liên từ (because, while, so, although) → viết câu ghép: <i>She is holding an umbrella <u>because</u> it is raining.</i></li>
<li>Được đổi dạng từ (hand → handing). Câu ngắn, ĐÚNG quan trọng hơn câu dài.</li>
</ul>

<h3>✉️ Câu 6–7: Khung email</h3>
<div class="sample">Dear [Name],

Thank you for your e-mail regarding [topic]. I am writing to [mục đích].

[Yêu cầu 1] First, ...
[Yêu cầu 2] Second, ...
[Yêu cầu 3] Finally, ...

I look forward to hearing from you.

Best regards,
[Your name]</div>
<p>Cụm hữu ích: <i>I would like to know whether... · Could you please let me know...? · I was wondering if... · I would appreciate it if you could... · I suggest that... · Please do not hesitate to contact me if...</i></p>

<h3>📝 Câu 8: Khung bài luận 5 đoạn (300–350 từ)</h3>
<div class="sample">MỞ BÀI (40–50 từ): Diễn đạt lại đề + nêu rõ quan điểm + 2 lý do.
  "Some people believe that ... . Personally, I strongly agree that ... for two main reasons: ... and ... ."

THÂN 1 (90–110 từ): Lý do 1 → giải thích → ví dụ cụ thể (kinh nghiệm bản thân).
  "First of all, ... . This is because ... . For example, when I worked at ..., ... . As a result, ..."

THÂN 2 (90–110 từ): Lý do 2 → giải thích → ví dụ.
  "In addition, ... . To illustrate, ... ."

(Tuỳ chọn) PHẢN BIỆN (40–60 từ): "Admittedly, some people may argue that ... . However, ..."

KẾT BÀI (40–50 từ): Nhắc lại quan điểm + tóm tắt 2 lý do.
  "In conclusion, I firmly believe that ... because ... and ... ."</div>
<div class="tip">💡 Bí quyết điểm cao: mỗi lý do phải có <b>ví dụ cụ thể</b> (tên công ty, con số, tình huống). Dùng đa dạng từ nối: <i>First of all, In addition, Moreover, For instance, As a result, On the other hand, In conclusion</i>.</div>
<div class="warn">⚠ Lỗi hay mất điểm: sai chia động từ, thiếu mạo từ (a/the), câu quá dài không có dấu chấm, dùng từ quá thân mật (gonna, wanna), không trả lời đủ yêu cầu email.</div>`,

scramble: [
'The meeting has been postponed until next Monday.',
'Please submit your report by the end of the week.',
'All employees are required to attend the training session.',
'We are writing to inform you about a change in our policy.',
'I would appreciate it if you could send me the details.',
'The new office is located on the third floor of the building.',
'Customers who order online will receive a ten percent discount.',
'Although the project was difficult, the team finished it on time.',
'Could you let me know when you are available for a meeting?',
'The package was delivered to the wrong address yesterday.',
'Thank you for your interest in our company\'s products.',
'We look forward to hearing from you soon.',
'The manager asked me to prepare a presentation for the client.',
'If you have any questions, please do not hesitate to contact me.',
'Our sales have increased significantly since we launched the new website.',
'The conference will take place at the Grand Hotel in March.',
'I am writing to apply for the position of marketing assistant.',
'It is important for every employee to follow the safety rules.',
'The company decided to hire more staff because of the increase in orders.',
'Please find attached a copy of the signed contract.',
'In my opinion, working from home can improve productivity.',
'One advantage of living in a city is easy access to public transportation.',
'I strongly believe that companies should invest in employee training.',
'For example, my previous employer offered free language classes.',
'The new system is not only faster but also easier to use.',
'Unfortunately, the item you ordered is currently out of stock.',
'We apologize for any inconvenience this may have caused.',
'The woman is handing a document to the man at the desk.',
'Several people are waiting in line to buy tickets.',
'The workers are wearing helmets while they repair the road.'
],

keyword: [
{scene:'Một người phụ nữ đang đưa một tập tài liệu cho người đàn ông ngồi ở bàn làm việc.',keys:['hand','document'],samples:['The woman is handing a document to the man.','A woman is handing some documents to her coworker at his desk.']},
{scene:'Hai đồng nghiệp đang họp, ngồi quanh một chiếc bàn tròn.',keys:['meeting','around'],samples:['Two colleagues are having a meeting around a round table.']},
{scene:'Một người đàn ông cầm ô đứng ở trạm xe buýt, trời đang mưa.',keys:['umbrella','because'],samples:['The man is holding an umbrella because it is raining.']},
{scene:'Hành khách đang xếp hàng ở quầy làm thủ tục sân bay.',keys:['line','check in'],samples:['Passengers are standing in line to check in for their flight.']},
{scene:'Một đầu bếp đang nấu ăn trong bếp nhà hàng.',keys:['chef','prepare'],samples:['A chef is preparing a meal in the restaurant kitchen.']},
{scene:'Người phụ nữ đang dùng laptop, ngồi cạnh cửa sổ.',keys:['laptop','next to'],samples:['The woman is using a laptop next to the window.']},
{scene:'Một công nhân đang sơn bức tường bên ngoài tòa nhà.',keys:['worker','paint'],samples:['A worker is painting the wall of the building.']},
{scene:'Một khách hàng đang trả tiền cho thu ngân tại quầy.',keys:['pay','cashier'],samples:['A customer is paying the cashier at the counter.']},
{scene:'Nhiều ô tô đang đỗ phía trước một tòa nhà văn phòng.',keys:['park','in front of'],samples:['Many cars are parked in front of the office building.']},
{scene:'Một người đàn ông vừa đi bộ vừa nói chuyện điện thoại.',keys:['talk','while'],samples:['The man is talking on the phone while he is walking down the street.']},
{scene:'Một nhóm người đang ngồi nghe thuyết trình, người thuyết trình đứng cạnh màn hình.',keys:['listen','presentation'],samples:['A group of people is listening to a presentation.']},
{scene:'Người phụ nữ đặt một chiếc hộp lên kệ trong kho.',keys:['box','on'],samples:['The woman is putting a box on the shelf in the warehouse.']},
{scene:'Hai người đàn ông bắt tay nhau sau cuộc họp.',keys:['shake hands','after'],samples:['Two men are shaking hands after the meeting.']},
{scene:'Nhân viên bán hàng đang giới thiệu một chiếc điện thoại cho khách.',keys:['show','customer'],samples:['The salesperson is showing a new phone to a customer.']},
{scene:'Các thùng hàng đang được chất lên xe tải.',keys:['truck','load'],samples:['Boxes are being loaded onto the truck.','Two workers are loading boxes onto a truck.']},
{scene:'Một người phụ nữ đang tưới cây trong văn phòng.',keys:['water','plant'],samples:['The woman is watering the plants in the office.']},
{scene:'Khách đang chờ ở sảnh khách sạn, ngồi trên sofa.',keys:['wait','lobby'],samples:['Some guests are waiting in the hotel lobby.']},
{scene:'Người đàn ông đang sửa máy photocopy, nắp máy đang mở.',keys:['repair','so that'],samples:['The man is repairing the copier so that the staff can use it again.']},
{scene:'Hai người đang đi xe đạp dọc bờ sông.',keys:['ride','along'],samples:['Two people are riding bicycles along the river.']},
{scene:'Cô giáo đang viết lên bảng trắng trước lớp học.',keys:['write','whiteboard'],samples:['The teacher is writing on the whiteboard in front of the class.']}
],

errors: [
{w:'The informations you sent were very useful.',r:'The information you sent was very useful.',why:'"information" không đếm được → không thêm -s, động từ số ít.'},
{w:'She is responsible to organize the event.',r:'She is responsible for organizing the event.',why:'responsible for + V-ing.'},
{w:'We discussed about the new budget.',r:'We discussed the new budget.',why:'discuss là ngoại động từ, không đi với "about".'},
{w:'Each employees must wear a badge.',r:'Each employee must wear a badge.',why:'each + danh từ số ít.'},
{w:'I look forward to meet you.',r:'I look forward to meeting you.',why:'look forward to + V-ing.'},
{w:'The meeting was postponed because of it rained.',r:'The meeting was postponed because it rained.',why:'because + mệnh đề; because of + danh từ.'},
{w:'Despite he was tired, he finished the report.',r:'Although he was tired, he finished the report.',why:'despite + N/V-ing; mệnh đề phải dùng although.'},
{w:'The number of customers have increased.',r:'The number of customers has increased.',why:'"The number of" → động từ số ít.'},
{w:'If I will have time, I will call you.',r:'If I have time, I will call you.',why:'Mệnh đề If loại 1 dùng hiện tại đơn.'},
{w:'She has worked here since five years.',r:'She has worked here for five years.',why:'for + khoảng thời gian; since + mốc.'},
{w:'The manager suggested to hire more staff.',r:'The manager suggested hiring more staff.',why:'suggest + V-ing.'},
{w:'Our new product is more cheaper than theirs.',r:'Our new product is cheaper than theirs.',why:'Tính từ ngắn chỉ thêm -er, không dùng "more".'},
{w:'The equipments are very expensive.',r:'The equipment is very expensive.',why:'"equipment" không đếm được.'},
{w:'He is interesting in marketing.',r:'He is interested in marketing.',why:'Người cảm thấy → -ed: interested in.'},
{w:'Please reply me as soon as possible.',r:'Please reply to me as soon as possible.',why:'reply to sb.'},
{w:'The report must be finish by Friday.',r:'The report must be finished by Friday.',why:'Bị động sau modal: must be + V3.'},
{w:'I am agree with your opinion.',r:'I agree with your opinion.',why:'"agree" là động từ, không dùng "am".'},
{w:'The company was founded on 1998.',r:'The company was founded in 1998.',why:'in + năm.'},
{w:'Mr. Kim, who office is on the second floor, is our director.',r:'Mr. Kim, whose office is on the second floor, is our director.',why:'Sở hữu + danh từ → whose.'},
{w:'The conference will be taken place in May.',r:'The conference will take place in May.',why:'"take place" không có dạng bị động.'},
{w:'I have received your e-mail yesterday.',r:'I received your e-mail yesterday.',why:'"yesterday" → quá khứ đơn, không dùng HTHT.'},
{w:'Could you send me more informations about the price?',r:'Could you send me more information about the price?',why:'information không đếm được.'},
{w:'The staff is very friendly and they helps customers.',r:'The staff are very friendly and they help customers.',why:'Sau "they" động từ không thêm -s (staff chỉ nhân viên thường dùng số nhiều).'},
{w:'I am writing to ask about the job which you advertise it.',r:'I am writing to ask about the job which you advertised.',why:'Trong mệnh đề quan hệ không lặp lại tân ngữ "it"; quảng cáo đã đăng → quá khứ.'}
],

emails: [
{title:'Hỏi về khóa học', prompt:`<p><b>From:</b> Sunrise Language Center<br><b>To:</b> Customers<br><b>Subject:</b> New business English courses</p><p>We are pleased to announce new business English courses starting next month. Classes are available in the morning and evening. Please contact us if you would like more information.</p>`, task:'Respond to the e-mail as if you are an office worker. In your e-mail, ask <b>TWO</b> questions and make <b>ONE</b> request.', sample:`Dear Sunrise Language Center,

Thank you for your e-mail about the new business English courses. I am an accountant, and I would like to improve my English for meetings and e-mails, so I am very interested in your program.

First, could you tell me how much the course costs and whether my company can pay by invoice? Second, I would like to know how many students are in each class, because I prefer small groups.

Also, since I work until 6 P.M., I would appreciate it if you could send me the full schedule of the evening classes.

I look forward to hearing from you.

Best regards,
Minh Nguyen`},
{title:'Phàn nàn về đơn hàng', prompt:`<p><b>From:</b> Customer Service, OfficeMart<br><b>Subject:</b> Your recent order</p><p>Thank you for shopping with OfficeMart. Your order #4471 was delivered yesterday. We hope you are satisfied with your purchase. If there are any problems, please let us know.</p>`, task:'Respond as a customer. Describe <b>TWO</b> problems with your order and make <b>ONE</b> request.', sample:`Dear OfficeMart Customer Service,

Thank you for your e-mail. Unfortunately, I am writing to report some problems with my order #4471, which arrived yesterday.

First, I ordered ten boxes of printer paper, but only eight boxes were delivered. Second, one of the two desk chairs has a broken wheel, so it cannot be used safely.

I would appreciate it if you could send the missing paper and replace the damaged chair as soon as possible. Please let me know when the new items will arrive.

Thank you for your help.

Sincerely,
Lan Tran`},
{title:'Lên kế hoạch tiệc công ty', prompt:`<p><b>From:</b> Kevin Ross, HR Manager<br><b>To:</b> Department heads<br><b>Subject:</b> Year-end party</p><p>We are starting to plan the company's year-end party. I would like to hear your ideas. Please reply with your suggestions.</p>`, task:'Respond as a department head. Give <b>THREE</b> suggestions for the party.', sample:`Dear Kevin,

Thank you for asking for our ideas about the year-end party. Here are three suggestions from my team.

First, I suggest that we hold the party at a hotel near the office, such as the Riverside Hotel, so that everyone can get there easily after work. Second, it would be great to include a short awards ceremony to recognize employees who did outstanding work this year. Finally, many staff members would like to bring their families, so we could organize some activities for children.

Please let me know if you need any help with the planning.

Best regards,
Hoa Pham
Sales Department`},
{title:'Đặt phòng khách sạn công tác', prompt:`<p><b>From:</b> Grand Plaza Hotel<br><b>Subject:</b> Thank you for your inquiry</p><p>Thank you for your interest in the Grand Plaza Hotel. We have rooms available for the dates you mentioned. Please let us know your requirements so that we can prepare your reservation.</p>`, task:'Respond as a business traveler. Give <b>TWO</b> pieces of information and ask <b>ONE</b> question.', sample:`Dear Grand Plaza Hotel,

Thank you for your quick reply. I would like to reserve a room for my business trip next month.

I will arrive on Monday, March 10, and leave on Thursday, March 13. I would prefer a quiet, non-smoking room with a desk, because I will need to work in the evenings.

In addition, could you tell me whether the hotel provides a shuttle service from the airport? My flight lands at 9 P.M.

I look forward to your confirmation.

Sincerely,
Tuan Le`},
{title:'Xin nghỉ phép / đổi lịch họp', prompt:`<p><b>From:</b> Sarah Kim, Project Manager<br><b>Subject:</b> Project meeting on Friday</p><p>Hi everyone, our next project meeting will be held this Friday at 2 P.M. in Room 301. Please prepare a short update on your tasks.</p>`, task:'Respond as a team member. Explain <b>ONE</b> problem and make <b>TWO</b> suggestions.', sample:`Hi Sarah,

Thank you for the information about Friday's meeting. Unfortunately, I will not be able to attend at 2 P.M. because I have to visit a client in another city that afternoon.

I have two suggestions. First, would it be possible to move the meeting to Friday morning, for example at 9 A.M.? Second, if the time cannot be changed, I could send you a written update on my tasks by Thursday evening so that you can share it with the team.

Please let me know which option works best for you.

Best regards,
Duc`},
{title:'Hỏi về vị trí tuyển dụng', prompt:`<p><b>From:</b> Bright Tech Recruitment<br><b>Subject:</b> Marketing Assistant position</p><p>Thank you for applying for the Marketing Assistant position. We would like to invite you to an interview next week. Please reply to arrange a time.</p>`, task:'Respond as the applicant. Ask <b>TWO</b> questions and give <b>ONE</b> piece of information.', sample:`Dear Bright Tech Recruitment,

Thank you very much for inviting me to an interview for the Marketing Assistant position. I am very pleased to have this opportunity.

I am available on Tuesday and Wednesday afternoon next week. Could you please let me know which of these times would be convenient for you? Also, I would like to know whether I should prepare a short presentation or bring samples of my previous work.

I look forward to meeting you.

Best regards,
Thao Vu`}
],

essays: [
{prompt:'Some people prefer to work for a large company, while others prefer to work for a small company. Which do you prefer? Give reasons and examples to support your opinion.', outline:'Quan điểm: công ty nhỏ.\nLý do 1: Học được nhiều kỹ năng vì làm nhiều việc khác nhau → ví dụ: thực tập ở startup 10 người, vừa làm marketing vừa chăm sóc khách hàng.\nLý do 2: Quan hệ gần gũi với quản lý → được ghi nhận nhanh, thăng tiến nhanh.\nPhản biện: công ty lớn lương cao, ổn định – nhưng với người trẻ, kinh nghiệm quan trọng hơn.', sample:`Choosing between a large company and a small company is an important decision for anyone starting a career. Although large companies offer higher salaries and more stability, I personally prefer to work for a small company for two main reasons: the chance to learn many different skills and the close relationship with managers.

First of all, employees at small companies usually have a wider range of responsibilities. Because there are fewer staff members, each person has to handle several tasks. For example, when I worked as an intern at a startup with only ten employees, I was responsible not only for writing social media posts but also for answering customer e-mails and preparing simple sales reports. As a result, I learned more in six months than many of my friends who worked at large corporations, where they only did one type of task every day.

In addition, small companies allow employees to build closer relationships with their managers. In a small office, the director often knows every employee personally and can see their contributions directly. To illustrate, my manager at the startup noticed my efforts quickly and gave me the opportunity to lead a small project after only three months. This kind of trust motivated me to work even harder. In a large company, it might take years before senior managers even learn your name.

Admittedly, some people may argue that large companies provide better benefits and job security. This is certainly true. However, for young people who are just beginning their careers, gaining practical experience and recognition is more valuable in the long term than a slightly higher salary.

In conclusion, I firmly believe that working for a small company is the better choice, especially at the start of a career, because it helps employees develop a variety of skills and build strong relationships with their managers.`},
{prompt:'Do you agree or disagree with the following statement? "Employees should be allowed to work from home at least two days a week." Give reasons and examples to support your opinion.', outline:'Quan điểm: Đồng ý.\nLý do 1: Tiết kiệm thời gian & chi phí đi lại → thời gian đó dùng để làm việc/nghỉ ngơi → năng suất cao hơn. Ví dụ: đi làm mất 1.5 tiếng/ngày ở Hà Nội.\nLý do 2: Cân bằng cuộc sống → nhân viên hài lòng, ít nghỉ việc. Ví dụ: công ty bạn bè áp dụng hybrid, tỉ lệ nghỉ việc giảm.\nPhản biện: khó giao tiếp nhóm → vẫn có 3 ngày ở văn phòng + công cụ online.', sample:''},
{prompt:'Some people think that the best way to learn a new skill is by taking a class. Others think it is better to learn by yourself. Which do you prefer and why?', outline:'Quan điểm: Học qua lớp học.\nLý do 1: Có giáo viên sửa lỗi ngay → tiến bộ nhanh. Ví dụ: học phát âm tiếng Anh.\nLý do 2: Có lịch cố định + bạn học → kỷ luật & động lực. Ví dụ: tự học guitar bỏ sau 2 tuần, đi lớp thì duy trì 6 tháng.\nPhản biện: tự học rẻ & linh hoạt – nhưng dễ bỏ cuộc.', sample:''},
{prompt:'What is the most important quality of a good manager? Use specific reasons and examples to support your answer.', outline:'Quan điểm: Kỹ năng giao tiếp/lắng nghe.\nLý do 1: Giao việc rõ ràng → tránh sai sót. Ví dụ: dự án bị trễ vì mục tiêu không rõ.\nLý do 2: Lắng nghe nhân viên → nhân viên có động lực & đóng góp ý tưởng.\nKết: các phẩm chất khác (chuyên môn, quyết đoán) đều cần giao tiếp tốt để phát huy.', sample:''},
{prompt:'Do you agree or disagree: "Companies should spend more money on training their employees." Give reasons and examples.', outline:'Quan điểm: Đồng ý.\nLý do 1: Nhân viên giỏi hơn → năng suất & chất lượng dịch vụ tăng → lợi nhuận. Ví dụ: khóa chăm sóc khách hàng giảm khiếu nại.\nLý do 2: Nhân viên trung thành hơn → giảm chi phí tuyển dụng.\nPhản biện: tốn chi phí, nhân viên có thể nghỉ sau khi học – có thể ký cam kết.', sample:''},
{prompt:'Some people believe that technology has made our lives more complicated. Others believe it has made life easier. Which view do you agree with?', outline:'Quan điểm: Dễ dàng hơn.\nLý do 1: Giao tiếp & làm việc từ xa: email, họp online → tiết kiệm thời gian. Ví dụ: họp với đối tác Nhật qua Zoom.\nLý do 2: Dịch vụ tiện lợi: ngân hàng online, đặt đồ ăn → làm việc vặt nhanh.\nPhản biện: quá tải thông tin – nhưng do cách dùng, không do công nghệ.', sample:''}
]
};
