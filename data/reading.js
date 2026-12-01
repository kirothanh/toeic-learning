/* Part 6 & Part 7 practice. Chỗ trống: <span class="blank">[n]</span> */
const _B = n => `<span class="blank">[${n}]</span>`;
const _S = n => `<span class="slot">— [${n}] —</span>`;

window.READING_TIPS = `
<h3>⏱️ Phân bổ thời gian (75 phút / 100 câu)</h3>
<div class="table-wrap"><table>
<tr><th>Phần</th><th>Số câu</th><th>Thời gian mục tiêu</th><th>Tốc độ</th></tr>
<tr><td>Part 5 – Điền câu</td><td>30</td><td>10–12 phút</td><td>~20 giây/câu</td></tr>
<tr><td>Part 6 – Điền đoạn văn</td><td>16</td><td>8–10 phút</td><td>~2 phút/đoạn</td></tr>
<tr><td>Part 7 – Đọc hiểu</td><td>54</td><td>53–57 phút</td><td>~1 phút/câu</td></tr>
</table></div>
<div class="warn">⚠ Người ở mức 600 thường <b>hết giờ ở Part 7</b>. Muốn 800+ thì Part 5+6 phải xong trong <b>≤ 20 phút</b>. Câu nào không chắc trong 30 giây → chọn bừa, đánh dấu, đi tiếp.</div>
<h3>📌 Part 5</h3>
<ol>
<li>Nhìn 4 đáp án TRƯỚC: cùng gốc từ → câu từ loại (không cần dịch); khác từ → câu nghĩa/ngữ pháp.</li>
<li>Câu từ loại: chỉ nhìn 2–3 từ quanh chỗ trống.</li>
<li>Câu từ vựng: tìm collocation; loại đáp án sai giới từ.</li>
</ol>
<h3>📌 Part 6</h3>
<ol>
<li>Đọc <b>cả đoạn</b>, không chỉ câu có chỗ trống — câu hỏi thì/từ nối/đại từ phụ thuộc ngữ cảnh câu trước & sau.</li>
<li>Câu <b>chèn câu</b> (sentence insertion): đọc câu trước và câu sau chỗ trống, tìm từ nối logic (đại từ <i>this, they, these</i>, từ nối <i>also, however</i>).</li>
<li>Câu chọn thì: xem ngày tháng trong email và các động từ xung quanh.</li>
</ol>
<h3>📌 Part 7</h3>
<ol>
<li><b>Đọc câu hỏi trước</b>, gạch từ khóa (tên người, số, ngày) rồi mới đọc bài để <b>scan</b>.</li>
<li>Đáp án đúng thường <b>paraphrase</b> (diễn đạt lại) chứ không chép y nguyên. Đáp án chép y nguyên từ bài thường là bẫy.</li>
<li>Câu <b>NOT true</b>: kiểm tra lần lượt từng đáp án, cái nào không thấy trong bài → chọn.</li>
<li>Câu <b>"What does X mean when he writes..."</b>: đọc 2–3 tin nhắn trước và sau.</li>
<li>Câu <b>chèn câu [1]-[4]</b>: làm cuối cùng của bài đó, khi đã hiểu nội dung.</li>
<li><b>Đoạn đôi/ba</b>: luôn có 1–2 câu phải <b>kết hợp thông tin</b> giữa các đoạn (giá trong bảng + ngày trong email...). Đọc kỹ bảng, chú thích có dấu *.</li>
<li>Câu hỏi <b>từ đồng nghĩa</b> ("closest in meaning to"): thay từng đáp án vào câu, chọn cái giữ nguyên nghĩa NGỮ CẢNH (không phải nghĩa phổ biến nhất).</li>
</ol>
<div class="tip">💡 Thứ tự làm Part 7 đề xuất: làm đoạn đơn (câu 147–175) trước, nếu thiếu giờ thì đoạn đôi/ba sẽ là phần hy sinh – nhưng mục tiêu 800+ là làm hết!</div>`;

window.PART6 = [
{ id: 'p6-1', title: 'E-mail: Chuyển văn phòng', texts: [{ label: 'E-mail', html: `
<p><b>To:</b> All Staff<br><b>From:</b> Facilities Management<br><b>Subject:</b> Office relocation</p>
<p>Dear Staff,</p>
<p>As many of you know, our company will be moving to a new office on Harbor Street next month. The move is scheduled to take place over the weekend of June 14. ${_B(1)} the move, all employees are asked to pack their personal belongings in the boxes provided.</p>
<p>Moving crews will arrive on Friday afternoon. ${_B(2)} The IT department will disconnect all computers on Friday at 3 P.M., so please save your work ${_B(3)} that time.</p>
<p>We understand that the move may cause some ${_B(4)}. Thank you for your patience and cooperation.</p>` }],
questions: [
{q:'Câu [1]',o:['In preparation for','In spite of','Instead of','As a result of'],a:0,e:'"Để chuẩn bị cho việc chuyển" → In preparation for. Các đáp án khác sai nghĩa.'},
{q:'Câu [2] – chọn câu phù hợp nhất',o:['They will transport all furniture and boxes to the new building.','The new office has a larger cafeteria.','Please submit your vacation requests early.','Our clients were satisfied with the service.'],a:0,e:'"They" = Moving crews (câu trước). Nội dung liên quan việc vận chuyển.'},
{q:'Câu [3]',o:['before','since','while','during'],a:0,e:'"save your work before that time" – lưu bài trước 3 giờ chiều (lúc ngắt máy). since/while/during sai nghĩa hoặc sai cấu trúc.'},
{q:'Câu [4]',o:['inconvenient','inconvenience','inconveniently','inconvenienced'],a:1,e:'Sau "some" và là tân ngữ của "cause" → danh từ inconvenience.'}
]},
{ id: 'p6-2', title: 'Quảng cáo: Nhà hàng mở chi nhánh', texts: [{ label: 'Advertisement', html: `
<p>Bella Cucina, the popular Italian restaurant, is ${_B(1)} a second location in the Riverside district. The new restaurant will open its doors on Saturday, March 3. To celebrate, all diners will receive a 20 percent discount on their meals ${_B(2)} the first week. ${_B(3)}</p>
<p>The new location features an outdoor terrace overlooking the river and can ${_B(4)} up to 120 guests. Reservations are recommended and can be made on our website.</p>` }],
questions: [
{q:'Câu [1]',o:['open','opened','opening','opens'],a:2,e:'"is + V-ing" → hiện tại tiếp diễn diễn tả kế hoạch: is opening.'},
{q:'Câu [2]',o:['while','during','when','since'],a:1,e:'Sau là cụm danh từ "the first week" → giới từ during.'},
{q:'Câu [3] – chọn câu phù hợp nhất',o:['In addition, children under 10 will receive a free dessert.','The restaurant was closed last year due to renovations.','Unfortunately, the event has been canceled.','Please return the form by Friday.'],a:0,e:'Tiếp nối ý ưu đãi khai trương ("In addition" bổ sung thêm ưu đãi).'},
{q:'Câu [4]',o:['accommodate','include','contain','attend'],a:0,e:'accommodate + số người = có sức chứa.'}
]},
{ id: 'p6-3', title: 'Memo: Quy trình hoàn ứng chi phí', texts: [{ label: 'Memo', html: `
<p><b>To:</b> All employees<br><b>From:</b> Accounting Department<br><b>Re:</b> New reimbursement procedure</p>
<p>Effective May 1, all requests for reimbursement of business expenses must be submitted ${_B(1)} our new online system. Paper forms will no longer be accepted.</p>
<p>To submit a request, log in to the employee portal and click "Expenses." Then upload a photo of each receipt. ${_B(2)} Requests ${_B(3)} within 30 days of the expense will be processed in the next payroll cycle.</p>
<p>A short video tutorial explaining the new system is available on the portal. If you have any questions, please contact Mr. Ortiz ${_B(4)} extension 4512.</p>` }],
questions: [
{q:'Câu [1]',o:['through','across','among','along'],a:0,e:'through = thông qua (hệ thống).'},
{q:'Câu [2] – chọn câu phù hợp nhất',o:['Receipts that are not clearly readable may be rejected.','The cafeteria will be closed on May 1.','Many employees enjoy working from home.','The portal was designed by an outside company in 2015.'],a:0,e:'Câu trước nói về upload ảnh hóa đơn → lưu ý về hóa đơn mờ.'},
{q:'Câu [3]',o:['submit','submitting','submitted','are submitted'],a:2,e:'Rút gọn MĐQH bị động: Requests (which are) submitted. Động từ chính của câu là "will be processed".'},
{q:'Câu [4]',o:['on','at','in','to'],a:1,e:'contact sb at + số điện thoại/số máy lẻ.'}
]},
{ id: 'p6-4', title: 'Thư: Gia hạn tạp chí', texts: [{ label: 'Letter', html: `
<p>Dear Ms. Harper,</p>
<p>Thank you for being a loyal subscriber to <i>Business Monthly</i>. Our records show that your subscription ${_B(1)} on August 31. To continue receiving the magazine without interruption, please renew your subscription before that date.</p>
<p>If you renew now, you will receive 12 issues for just $39, a savings of 35 percent off the cover price. ${_B(2)}, you will get free access to our digital edition, which includes ${_B(3)} articles not available in the print magazine. ${_B(4)} Simply visit www.businessmonthly.com/renew or call 1-800-555-0199.</p>
<p>Sincerely,<br>Customer Service Team</p>` }],
questions: [
{q:'Câu [1]',o:['expiring','will expire','expired','has expired'],a:1,e:'"please renew before that date" → ngày 31/8 chưa tới → tương lai will expire.'},
{q:'Câu [2]',o:['However','In addition','Otherwise','Therefore'],a:1,e:'Bổ sung thêm lợi ích → In addition.'},
{q:'Câu [3]',o:['exclude','exclusive','exclusively','exclusion'],a:1,e:'Trước danh từ "articles" → tính từ exclusive (độc quyền).'},
{q:'Câu [4] – chọn câu phù hợp nhất',o:['Renewing is quick and easy.','We apologize for the late delivery.','Your order has been shipped.','The magazine was founded in 1985.'],a:0,e:'Câu sau "Simply visit... or call" hướng dẫn cách gia hạn → câu dẫn "Renewing is quick and easy."'}
]},
{ id: 'p6-5', title: 'Bài báo: Công viên mở cửa lại', texts: [{ label: 'Article', html: `
<p>GREENVILLE — The city's largest park, Lakeside Park, will reopen to the public next Monday after a six-month renovation. The project cost $2.5 million and was ${_B(1)} funded by the state government. It added new walking paths, a playground, and an outdoor stage for concerts.</p>
<p>"We wanted to create a space that families can enjoy all year round," said Mayor Linda Cho. ${_B(2)} residents had long complained about the park's poor condition, the city decided to act, she explained.</p>
<p>${_B(3)} A free concert will be held on the new stage on opening day. The event is ${_B(4)} to attract thousands of visitors.</p>` }],
questions: [
{q:'Câu [1]',o:['part','partial','partially','parts'],a:2,e:'Bổ nghĩa cho động từ "funded" → trạng từ partially (một phần).'},
{q:'Câu [2]',o:['Because','Despite','Although','Therefore'],a:0,e:'Nguyên nhân (cư dân phàn nàn) → kết quả (thành phố hành động); sau là mệnh đề → Because.'},
{q:'Câu [3] – chọn câu phù hợp nhất',o:['The reopening will be marked with a celebration.','The park was originally built in 1950.','The mayor was elected two years ago.','Construction costs have risen nationwide.'],a:0,e:'Câu sau nói về buổi hòa nhạc ngày khai trương → giới thiệu "lễ kỷ niệm".'},
{q:'Câu [4]',o:['expected','expecting','expects','expectation'],a:0,e:'be expected to V = được dự đoán sẽ.'}
]},
{ id: 'p6-6', title: 'E-mail: Thư mời nhận việc', texts: [{ label: 'E-mail', html: `
<p>Dear Mr. Patel,</p>
<p>On behalf of Norton Engineering, I am pleased to offer you the position of project coordinator. We were very impressed ${_B(1)} your experience and your ideas during the interview.</p>
<p>Your start date will be Monday, October 2. On your first day, you will attend an orientation session ${_B(2)} by our human resources manager. During the session, you will learn about our policies and benefits. ${_B(3)}</p>
<p>Please sign the attached contract and return it to me by September 20. If you have any questions, feel free to contact me. We look forward to ${_B(4)} you to the team.</p>
<p>Best regards,<br>Laura Chen<br>Human Resources Director</p>` }],
questions: [
{q:'Câu [1]',o:['by','at','for','of'],a:0,e:'be impressed by/with = ấn tượng với.'},
{q:'Câu [2]',o:['leads','led','leading','to lead'],a:1,e:'Buổi định hướng ĐƯỢC dẫn dắt bởi... → phân từ bị động led.'},
{q:'Câu [3] – chọn câu phù hợp nhất',o:['Afterward, you will have lunch with your new colleagues.','Unfortunately, the position has been filled.','We received over 200 applications last year.','Please let us know if you are interested in the job.'],a:0,e:'Tiếp tục mô tả lịch trình ngày đầu tiên ("Afterward").'},
{q:'Câu [4]',o:['welcome','welcoming','welcomed','be welcomed'],a:1,e:'look forward to + V-ing.'}
]}
];

window.PART7 = [
{ id: 'p7-1', title: 'Thông báo: Cắt nước tòa nhà', type: 'Đoạn đơn', texts: [{ label: 'Notice', html: `
<p style="text-align:center"><b>NOTICE TO ALL TENANTS — Westbrook Towers</b></p>
<p>The water supply to the entire building will be shut off on Thursday, April 10, from 9:00 A.M. to 3:00 P.M. while workers replace the main pipe in the basement. During this time, tenants will not be able to use sinks, showers, or toilets.</p>
<p>We recommend that you store some water in advance. Bottled water will be available free of charge in the lobby throughout the day.</p>
<p>We apologize for any inconvenience. If the work is not completed by 3:00 P.M., an update will be posted on this board. For questions, please contact the building manager, Ms. Rhee, at 555-0143.</p>` }],
questions: [
{q:'What is the purpose of the notice?',o:['To announce a temporary service interruption','To introduce a new building manager','To request payment of rent','To advertise bottled water'],a:0,e:'"The water supply ... will be shut off" → thông báo gián đoạn dịch vụ tạm thời (paraphrase).'},
{q:'What will be available in the lobby on April 10?',o:['A repair crew','Free water','A new notice board','The building manager\'s office'],a:1,e:'"Bottled water will be available free of charge in the lobby".'},
{q:'According to the notice, what will happen if the work takes longer than planned?',o:['Tenants will receive a discount.','Ms. Rhee will call each tenant.','Information will be posted.','The work will continue the next day.'],a:2,e:'"an update will be posted on this board".'}
]},
{ id: 'p7-2', title: 'E-mail: Sửa thiết kế brochure', type: 'Đoạn đơn', texts: [{ label: 'E-mail', html: `
<p><b>From:</b> Daniel Moore &lt;dmoore@trilinkmedia.com&gt;<br><b>To:</b> Sophie Laurent<br><b>Date:</b> September 3<br><b>Subject:</b> Brochure design</p>
<p>Dear Ms. Laurent,</p>
<p>Thank you for sending the first draft of the brochure for our upcoming product launch. Overall, our team is very pleased with the design, especially the cover photo. However, we would like to request a few changes.</p>
<p>First, the logo on page 2 is the old version; please replace it with the updated logo I have attached. Second, the price of the XR-200 headphones should be $149, not $159. Finally, could you make the text on the back page slightly larger? Several of my colleagues found it difficult to read.</p>
<p>We need to send the final version to the printer by September 12. Would it be possible for you to send us the revised draft by September 8? That would give us time to review it once more.</p>
<p>Best regards,<br>Daniel Moore<br>Marketing Manager, Trilink Media</p>` }],
questions: [
{q:'Who most likely is Ms. Laurent?',o:['A printer','A graphic designer','A marketing manager','A photographer'],a:1,e:'Cô ấy gửi "first draft of the brochure" và được yêu cầu sửa logo, cỡ chữ → nhà thiết kế đồ họa.'},
{q:'What is NOT mentioned as a change Mr. Moore requests?',o:['Updating a logo','Correcting a price','Changing the cover photo','Enlarging some text'],a:2,e:'Ông ấy khen cover photo ("especially the cover photo"), không yêu cầu đổi.'},
{q:'By when does Mr. Moore want to receive the revised draft?',o:['September 3','September 8','September 12','September 15'],a:1,e:'"send us the revised draft by September 8". (Sept 12 là hạn gửi nhà in – bẫy.)'}
]},
{ id: 'p7-3', title: 'Quảng cáo: Giao hàng tạp hóa', type: 'Đoạn đơn', texts: [{ label: 'Advertisement', html: `
<p style="text-align:center"><b>FRESHWAY GROCERY DELIVERY</b><br>Too busy to shop? Let Freshway bring fresh groceries to your door!</p>
<ul>
<li>Choose from over 5,000 products, including fresh fruit, vegetables, and meat from local farms.</li>
<li>Order by 11 A.M. for same-day delivery. Orders placed after 11 A.M. will be delivered the next day.</li>
<li>Delivery is free on orders over $50. A $5.99 fee applies to smaller orders.</li>
<li>Not satisfied with an item? We'll refund you, no questions asked.</li>
</ul>
<p>Download the Freshway app today and enter code NEW15 to save 15% on your first order. Offer valid until June 30.</p>` }],
questions: [
{q:'What is being advertised?',o:['A farm','A cooking class','A grocery delivery service','A restaurant'],a:2,e:'Tiêu đề "GROCERY DELIVERY".'},
{q:'What is true about orders under $50?',o:['They are delivered the next day.','They require a delivery fee.','They cannot be refunded.','They must be placed by 11 A.M.'],a:1,e:'"A $5.99 fee applies to smaller orders" (smaller = dưới $50).'},
{q:'How can new customers get a discount?',o:['By ordering before 11 A.M.','By spending over $50','By using a code in the app','By visiting a local farm'],a:2,e:'"enter code NEW15 to save 15% on your first order".'}
]},
{ id: 'p7-4', title: 'Tin nhắn: Mua văn phòng phẩm', type: 'Chuỗi tin nhắn', texts: [{ label: 'Text message chain', html: `
<p><b>Karen Liu [10:12 A.M.]</b> Hi Tom, are you still at the office supply store?</p>
<p><b>Tom Becker [10:13 A.M.]</b> Yes, I'm just about to pay. Why?</p>
<p><b>Karen Liu [10:14 A.M.]</b> We're almost out of printer paper. Could you pick up five boxes?</p>
<p><b>Tom Becker [10:15 A.M.]</b> Sure thing. Anything else?</p>
<p><b>Karen Liu [10:15 A.M.]</b> Maybe some blue pens, but only if they're on sale.</p>
<p><b>Tom Becker [10:17 A.M.]</b> They're 30 percent off this week.</p>
<p><b>Karen Liu [10:18 A.M.]</b> Perfect. Get two packs, then. Thanks!</p>` }],
questions: [
{q:'Why does Ms. Liu contact Mr. Becker?',o:['To ask him to buy additional items','To cancel an order','To ask about a delivery','To schedule a meeting'],a:0,e:'Cô nhờ anh mua thêm giấy in và bút.'},
{q:'At 10:17 A.M., what does Mr. Becker mean when he writes, "They\'re 30 percent off this week"?',o:['The store is closing soon.','A condition Ms. Liu mentioned has been met.','The pens are out of stock.','He does not want to buy pens.'],a:1,e:'Ms. Liu chỉ muốn mua bút "nếu đang giảm giá" → anh xác nhận điều kiện đó đã thỏa.'}
]},
{ id: 'p7-5', title: 'Bài báo: Tiệm bánh mở rộng', type: 'Đoạn đơn (chèn câu)', texts: [{ label: 'Article', html: `
<p><b>Local Bakery Expands</b><br><i>By Maria Santos</i></p>
<p>RIVERTON (May 4) — Golden Crust Bakery, a family-owned business that has served Riverton for over 30 years, will open a second location on Elm Street this summer. ${_S(1)}</p>
<p>Owner Peter Novak said the decision was driven by customer demand. "Every weekend, we have long lines out the door," he explained. "Many customers told us they wished we were closer to the north side of town." ${_S(2)}</p>
<p>The new shop will be larger than the original and will include a seating area for 40 customers. It will also offer a lunch menu featuring sandwiches and soups, which the current location does not serve. ${_S(3)}</p>
<p>Mr. Novak plans to hire 15 new employees, including bakers and counter staff. ${_S(4)} Applications can be submitted in person at the Main Street store or online at goldencrustbakery.com.</p>` }],
questions: [
{q:'What is the article mainly about?',o:['A bakery\'s new location','A change in ownership','A cooking competition','A new recipe'],a:0,e:'Câu đầu: "will open a second location".'},
{q:'According to the article, why is Golden Crust opening a new shop?',o:['Its rent increased.','Its current building is being renovated.','Customers requested a more convenient location.','It won an award.'],a:2,e:'"Many customers told us they wished we were closer to the north side of town."'},
{q:'What will the new location offer that the original does not?',o:['Fresh bread','Online ordering','Lunch items','Delivery'],a:2,e:'"a lunch menu ... which the current location does not serve".'},
{q:'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? <br><i>"Experience is preferred but not required."</i>',o:['[1]','[2]','[3]','[4]'],a:3,e:'Câu nói về yêu cầu kinh nghiệm → đặt ngay sau câu về tuyển 15 nhân viên.'}
]},
{ id: 'p7-6', title: 'Chat nhóm: Dời buổi thuyết trình', type: 'Thảo luận online', texts: [{ label: 'Online chat discussion', html: `
<p><b>Alicia Gomez [2:01 P.M.]</b> Hi team. The client from Hanford Hotels just called. They want to move our presentation from Friday to Wednesday.</p>
<p><b>Ben Carter [2:02 P.M.]</b> Wednesday? That's only two days from now.</p>
<p><b>Alicia Gomez [2:03 P.M.]</b> I know. Their CEO will be traveling on Friday, and she wants to see it in person.</p>
<p><b>Mina Park [2:04 P.M.]</b> The slides are mostly done. I just need the final budget figures from Ben.</p>
<p><b>Ben Carter [2:05 P.M.]</b> I can have those to you by tomorrow morning.</p>
<p><b>Alicia Gomez [2:06 P.M.]</b> Great. Mina, can you also print 15 copies of the proposal?</p>
<p><b>Mina Park [2:07 P.M.]</b> Will do. Should I book the large conference room for a rehearsal?</p>
<p><b>Alicia Gomez [2:08 P.M.]</b> Good idea. Let's practice tomorrow at 4 P.M.</p>
<p><b>Ben Carter [2:08 P.M.]</b> Works for me.</p>` }],
questions: [
{q:'Why was the presentation rescheduled?',o:['The slides were not ready.','The conference room was unavailable.','A client executive has a schedule conflict.','Mr. Carter will be traveling.'],a:2,e:'"Their CEO will be traveling on Friday" → CEO của khách hàng bận (paraphrase: client executive has a schedule conflict).'},
{q:'What will Mr. Carter provide?',o:['Printed copies','Budget information','A room reservation','Presentation slides'],a:1,e:'Mina cần "final budget figures from Ben".'},
{q:'At 2:02 P.M., what does Mr. Carter most likely mean when he writes, "That\'s only two days from now"?',o:['He is concerned about the short timeline.','He is not available on Wednesday.','He thinks Friday is a better day.','He has already finished his part.'],a:0,e:'Anh ngạc nhiên/lo vì thời gian chuẩn bị ngắn; Alicia đáp "I know".'},
{q:'What will the team do tomorrow at 4 P.M.?',o:['Meet the client','Rehearse the presentation','Print the proposal','Call the CEO'],a:1,e:'"Let\'s practice tomorrow at 4 P.M." – practice = rehearse.'}
]},
{ id: 'p7-7', title: 'Thư: Sách thư viện quá hạn', type: 'Đoạn đơn', texts: [{ label: 'Letter', html: `
<p><b>Greenfield Public Library</b><br>220 Oak Avenue</p>
<p>March 15</p>
<p>Mr. Henry Walsh<br>48 Pine Road</p>
<p>Dear Mr. Walsh,</p>
<p>Our records indicate that the following item, which you borrowed on February 10, is now overdue:</p>
<p><i>The History of Modern Architecture</i> by L. Grant — Due date: March 3</p>
<p>Late fees of $0.25 per day are charged for overdue books, up to a maximum of $10. As of today, you owe $3.00. Please return the book as soon as possible. You may pay the fee at the front desk or through your online account.</p>
<p>Please note that library members with unpaid fees of more than $5 cannot borrow additional materials until the fees are paid.</p>
<p>If you have already returned this item, please disregard this letter and accept our apologies.</p>
<p>Sincerely,<br>Ellen Brooks, Circulation Department</p>` }],
questions: [
{q:'Why was the letter sent?',o:['To announce new library hours','To remind a member about a late item','To confirm a book reservation','To request a donation'],a:1,e:'"the following item ... is now overdue".'},
{q:'How much does Mr. Walsh owe as of March 15?',o:['$0.25','$3.00','$5.00','$10.00'],a:1,e:'"As of today, you owe $3.00" (12 ngày × $0.25).'},
{q:'What will happen if Mr. Walsh\'s fees exceed $5?',o:['His membership will be canceled.','He will be unable to borrow other items.','He will receive a phone call.','He will need to buy the book.'],a:1,e:'"cannot borrow additional materials until the fees are paid".'}
]},
{ id: 'p7-8', title: 'Quảng cáo + E-mail: Thuê phòng hội nghị', type: 'Đoạn đôi', texts: [
{ label: 'Advertisement', html: `
<p style="text-align:center"><b>Lakeview Conference Center</b></p>
<p>Host your next event with us! Located just 10 minutes from downtown, Lakeview offers meeting rooms for groups of all sizes.</p>
<table><tr><th>Room</th><th>Capacity</th><th>Half-day rate</th><th>Full-day rate</th></tr>
<tr><td>Birch Room</td><td>20</td><td>$200</td><td>$350</td></tr>
<tr><td>Maple Room</td><td>50</td><td>$400</td><td>$700</td></tr>
<tr><td>Oak Hall</td><td>150</td><td>$900</td><td>$1,600</td></tr></table>
<p>All rates include Wi-Fi, a projector, and free parking. Catering is available for an additional charge. Book before July 31 and receive 10% off any full-day rental.</p>` },
{ label: 'E-mail', html: `
<p><b>To:</b> bookings@lakeviewcc.com<br><b>From:</b> Rachel Kim<br><b>Date:</b> July 20<br><b>Subject:</b> Room reservation</p>
<p>Hello,</p>
<p>I would like to reserve a room for our company's sales training on August 18. We expect about 40 participants, and the training will run from 9 A.M. to 5 P.M. We will also need lunch for all participants. Could you send me your catering menu and prices?</p>
<p>In addition, several of our staff will be driving from out of town. Can you confirm that there is enough parking for about 25 cars?</p>
<p>Thank you,<br>Rachel Kim<br>Training Coordinator, Brightway Insurance</p>` }],
questions: [
{q:'What is indicated about Lakeview Conference Center?',o:['It is located downtown.','It offers rooms of different sizes.','It provides free lunch.','It was recently renovated.'],a:1,e:'"meeting rooms for groups of all sizes" + bảng 3 phòng 20/50/150 chỗ. (Nằm cách downtown 10 phút, không phải ở downtown.)'},
{q:'Which room will Ms. Kim most likely reserve?',o:['Birch Room','Maple Room','Oak Hall','The lobby'],a:1,e:'40 người → Maple Room (sức chứa 50). Câu kết hợp 2 đoạn.'},
{q:'How much will Ms. Kim most likely pay for the room, not including catering?',o:['$400','$630','$700','$1,440'],a:1,e:'Cả ngày (9–5) Maple = $700, đặt ngày 20/7 trước 31/7 → giảm 10% = $630.'},
{q:'What does Ms. Kim ask about?',o:['Projector rental','Food and parking','Hotel rooms','Discounts for large groups'],a:1,e:'Cô hỏi menu catering và chỗ đậu xe.'},
{q:'In the e-mail, the word "run" in paragraph 1, line 2, is closest in meaning to',o:['hurry','operate','last','manage'],a:2,e:'"the training will run from 9 to 5" = kéo dài → last.'}
]},
{ id: 'p7-9', title: 'Lịch học + E-mail: Đăng ký khóa học', type: 'Đoạn đôi', texts: [
{ label: 'Schedule', html: `
<p style="text-align:center"><b>Northside Community College — Spring Evening Courses</b></p>
<table><tr><th>Course</th><th>Day</th><th>Time</th><th>Instructor</th><th>Fee</th></tr>
<tr><td>Introduction to Accounting</td><td>Monday</td><td>6:00–8:00 P.M.</td><td>J. Ortega</td><td>$180</td></tr>
<tr><td>Business Writing</td><td>Tuesday</td><td>6:30–8:30 P.M.</td><td>S. Mills</td><td>$150</td></tr>
<tr><td>Digital Marketing Basics</td><td>Wednesday</td><td>7:00–9:00 P.M.</td><td>A. Chowdhury</td><td>$200</td></tr>
<tr><td>Public Speaking</td><td>Thursday</td><td>6:00–7:30 P.M.</td><td>S. Mills</td><td>$120</td></tr></table>
<p>All courses run for 10 weeks, beginning the week of February 3. Students who register for two or more courses receive a 15% discount on the total fee. Registration closes January 27.</p>` },
{ label: 'E-mail', html: `
<p><b>To:</b> registration@northsidecc.edu<br><b>From:</b> Victor Han<br><b>Date:</b> January 22<br><b>Subject:</b> Course registration</p>
<p>Dear Registration Office,</p>
<p>I would like to sign up for the business writing course and the public speaking course this spring. My company will pay for both, so could you please send the invoice to my manager, Ms. Teresa Lowe, at tlowe@harborfinance.com?</p>
<p>Also, I noticed that both courses are taught by the same instructor. I took a workshop with this instructor last year and found it extremely helpful, so I am looking forward to the classes.</p>
<p>Regards,<br>Victor Han</p>` }],
questions: [
{q:'What is true about all the courses?',o:['They are taught by the same person.','They last ten weeks.','They cost the same.','They meet on weekends.'],a:1,e:'"All courses run for 10 weeks".'},
{q:'On which days will Mr. Han attend classes?',o:['Monday and Wednesday','Tuesday and Thursday','Wednesday and Thursday','Monday and Tuesday'],a:1,e:'Business Writing (Thứ Ba) + Public Speaking (Thứ Năm).'},
{q:'How much will Mr. Han\'s company most likely pay?',o:['$229.50','$255.00','$270.00','$300.00'],a:0,e:'$150 + $120 = $270, đăng ký ≥2 khóa giảm 15% → $229.50.'},
{q:'What is suggested about S. Mills?',o:['She is Mr. Han\'s manager.','Mr. Han has studied with this instructor before.','She works in the registration office.','She teaches accounting.'],a:1,e:'"I took a workshop with this instructor last year" — instructor của cả 2 khóa là S. Mills.'},
{q:'Why did Mr. Han write the e-mail?',o:['To request a refund','To register for courses and arrange payment','To complain about a fee','To apply for a teaching position'],a:1,e:'Đăng ký khóa + đề nghị gửi hóa đơn cho quản lý.'}
]},
{ id: 'p7-10', title: 'Web + Đơn hàng + E-mail: Nội thất văn phòng', type: 'Đoạn ba', texts: [
{ label: 'Web page', html: `
<p style="text-align:center"><b>Summit Office Furniture — Spring Sale</b></p>
<ul>
<li>All ergonomic chairs: 20% off through April 30.</li>
<li>Standing desks: Buy one, get a free monitor stand.</li>
<li>Free delivery within 30 miles of our Denver warehouse.</li>
<li>Assembly service: $40 per item.</li>
<li>Returns accepted within 30 days for store credit only.</li>
</ul>` },
{ label: 'Order form', html: `
<p><b>Order #58821</b> — Date: April 22<br>Customer: Nadia Rossi, Bloom Design Studio, Boulder (25 miles from Denver)</p>
<table><tr><th>Item</th><th>Qty</th><th>Price</th><th>Total</th></tr>
<tr><td>ErgoPro Chair</td><td>4</td><td><s>$250</s> $200</td><td>$800</td></tr>
<tr><td>FlexRise Standing Desk</td><td>2</td><td>$450</td><td>$900</td></tr>
<tr><td>Monitor stand (promotion)</td><td>2</td><td>$0</td><td>$0</td></tr>
<tr><td>Assembly (6 items)</td><td></td><td>$40</td><td>$240</td></tr>
<tr><td>Delivery</td><td></td><td></td><td>$0</td></tr>
<tr><th colspan="3">Total</th><th>$1,940</th></tr></table>` },
{ label: 'E-mail', html: `
<p><b>To:</b> support@summitoffice.com<br><b>From:</b> Nadia Rossi<br><b>Date:</b> May 10<br><b>Subject:</b> Order #58821</p>
<p>Hello,</p>
<p>We received our order last week, and the chairs and desks were assembled quickly and professionally. However, one of the standing desks does not rise smoothly; it stops halfway and makes a loud noise.</p>
<p>We would like this desk replaced rather than returned. I understand that your policy normally offers only store credit for returns, but I hope a replacement is possible in this case because the item appears to be defective.</p>
<p>Please let me know when a technician or delivery team can come to our studio.</p>
<p>Best regards,<br>Nadia Rossi</p>` }],
questions: [
{q:'Why did Ms. Rossi not pay for delivery?',o:['She picked up the items herself.','Her studio is within 30 miles of the warehouse.','She used a discount code.','She ordered more than five items.'],a:1,e:'Boulder cách Denver 25 miles (đơn hàng) + miễn phí giao trong 30 miles (web). Kết hợp 2 đoạn.'},
{q:'How many items did Ms. Rossi pay to have assembled?',o:['2','4','6','8'],a:2,e:'"Assembly (6 items)" = 4 ghế + 2 bàn.'},
{q:'What problem does Ms. Rossi report?',o:['A delivery was late.','A chair was missing.','A desk is not working properly.','She was charged twice.'],a:2,e:'"one of the standing desks does not rise smoothly".'},
{q:'What does Ms. Rossi request?',o:['Store credit','A full refund','A replacement product','A discount on her next order'],a:2,e:'"We would like this desk replaced".'},
{q:'According to the web page, what would customers normally receive for a returned item?',o:['A cash refund','Store credit','A free monitor stand','Free assembly'],a:1,e:'"Returns accepted within 30 days for store credit only".'}
]},
{ id: 'p7-11', title: 'Tin tuyển dụng: Trợ lý hành chính', type: 'Đoạn đơn', texts: [{ label: 'Job posting', html: `
<p><b>Position:</b> Administrative Assistant (Full-time)<br><b>Company:</b> Corvin Logistics, Portland</p>
<p>Corvin Logistics is seeking an organized and detail-oriented administrative assistant to support our operations team.</p>
<p><b>Responsibilities:</b> answering phone calls and e-mails, scheduling meetings, maintaining records, and preparing reports.</p>
<p><b>Requirements:</b> at least two years of office experience; strong knowledge of spreadsheet software; excellent communication skills. Knowledge of Spanish is a plus.</p>
<p>We offer a competitive salary, health insurance, and 20 days of paid vacation per year.</p>
<p>To apply, send a cover letter and résumé to careers@corvinlogistics.com by October 15. Only candidates selected for an interview will be contacted.</p>` }],
questions: [
{q:'What is a responsibility of the position?',o:['Driving delivery trucks','Preparing reports','Training new staff','Translating documents'],a:1,e:'"preparing reports".'},
{q:'What is NOT a requirement for the position?',o:['Office experience','Computer skills','Ability to speak Spanish','Communication skills'],a:2,e:'Tiếng Tây Ban Nha chỉ là "a plus" (điểm cộng), không bắt buộc. Computer skills = spreadsheet software (paraphrase).'},
{q:'The word "plus" in paragraph 4, line 2, is closest in meaning to',o:['advantage','sum','requirement','surplus'],a:0,e:'"is a plus" = là một lợi thế.'}
]},
{ id: 'p7-12', title: 'Memo: Lịch làm việc mùa cao điểm', type: 'Đoạn đơn', texts: [{ label: 'Memo', html: `
<p><b>MEMO</b><br><b>To:</b> All Warehouse Staff<br><b>From:</b> Gary Tran, Operations Manager<br><b>Date:</b> November 2<br><b>Subject:</b> Holiday schedule</p>
<p>As you know, November and December are our busiest months. To handle the increase in orders, we will extend warehouse hours beginning November 15. The warehouse will be open from 6 A.M. to 11 P.M., Monday through Saturday.</p>
<p>Staff who are interested in working additional shifts should sign up on the sheet outside my office by November 8. Overtime will be paid at one and a half times the regular hourly rate. Priority will be given to employees who have worked here for more than one year.</p>
<p>We will also hire 20 temporary workers. Experienced staff may be asked to help train them during their first week.</p>
<p>Thank you for your hard work during this busy season.</p>` }],
questions: [
{q:'Why are warehouse hours being extended?',o:['To prepare for an inspection','To deal with more orders','Because staff requested it','Because of a new contract'],a:1,e:'"To handle the increase in orders".'},
{q:'What should interested employees do by November 8?',o:['Register for extra shifts','Submit a vacation request','Attend a training session','Contact the temporary workers'],a:0,e:'"sign up on the sheet ... by November 8" – sign up = register.'},
{q:'What is indicated about employees with more than one year of service?',o:['They will receive a bonus.','They will be given preference for extra shifts.','They must work on Saturdays.','They will manage the temporary workers.'],a:1,e:'"Priority will be given to..." – priority = preference.'}
]}
];
