/* Ngữ pháp Part 5 — lý thuyết ngắn + bài tập. q: câu hỏi, o: 4 lựa chọn, a: đáp án (0-3), e: giải thích */
window.GRAMMAR = [
{
id: 'wordform', title: 'Từ loại (Word Form)', tag: 'Quan trọng nhất – ~30% Part 5',
theory: `
<p>Khoảng 8–10 câu Part 5 chỉ hỏi <b>từ loại</b>. Không cần dịch cả câu, chỉ cần nhìn <b>vị trí chỗ trống</b>.</p>
<h3>1. Nhận diện bằng hậu tố</h3>
<div class="table-wrap"><table>
<tr><th>Từ loại</th><th>Hậu tố thường gặp</th></tr>
<tr><td>Danh từ</td><td>-tion/-sion, -ment, -ness, -ity, -ance/-ence, -ship, -ism; chỉ người: -er/-or/-ee/-ant/-ist</td></tr>
<tr><td>Tính từ</td><td>-ive, -ful, -less, -able/-ible, -al, -ous, -ic, -ent/-ant, -ing/-ed</td></tr>
<tr><td>Động từ</td><td>-ize, -ify, -en, -ate</td></tr>
<tr><td>Trạng từ</td><td>-ly (⚠ <i>friendly, costly, timely, likely, orderly</i> là <b>tính từ</b>)</td></tr>
</table></div>
<h3>2. Vị trí</h3>
<ul>
<li><b>Danh từ</b>: sau <code>a/an/the</code>, sau tính từ sở hữu (<i>my, their, the company's</i>), sau giới từ, sau tính từ; làm chủ ngữ/tân ngữ. → <i>the <u>installation</u> of</i></li>
<li><b>Tính từ</b>: trước danh từ (<i>a <u>successful</u> plan</i>); sau <code>be/become/seem/remain/look</code>; cấu trúc <code>keep/make/find + O + adj</code>.</li>
<li><b>Trạng từ</b>: bổ nghĩa động từ (<i>work <u>hard</u></i>), tính từ (<i><u>extremely</u> popular</i>), trạng từ khác hoặc cả câu; đứng giữa <code>be/have + V3/V-ing</code> (<i>has <u>recently</u> opened</i>).</li>
<li><b>Động từ</b>: sau chủ ngữ; sau <code>can/will/should/must</code> → V nguyên mẫu.</li>
</ul>
<div class="tip">💡 <b>Mẹo 5 giây:</b> nhìn 2 từ trước và sau chỗ trống. <code>the ___ of</code> → N · <code>a ___ N</code> → adj · <code>be ___ V3</code> → adv · <code>will ___</code> → V.</div>
<div class="warn">⚠ Phân biệt N chỉ người và N chỉ vật: <i>applicant</i> (người nộp đơn) vs <i>application</i> (đơn). Nhìn động từ đi kèm để chọn.</div>`,
questions: [
{q:'The marketing team presented a very ------- proposal to the board.',o:['persuade','persuasive','persuasively','persuasion'],a:1,e:'Sau "very" và trước danh từ "proposal" → cần <b>tính từ</b>: persuasive (thuyết phục).'},
{q:'Ms. Tran has been working ------- to finish the report before the deadline.',o:['diligent','diligence','diligently','more diligent'],a:2,e:'Bổ nghĩa cho động từ "working" → <b>trạng từ</b> diligently.'},
{q:'The ------- of the new software took longer than expected.',o:['install','installed','installation','installs'],a:2,e:'Cấu trúc "The ___ of" → <b>danh từ</b>: installation.'},
{q:'All employees must keep their personal information -------.',o:['confidential','confidentially','confidentiality','confide'],a:0,e:'<b>keep + O + adj</b>: keep information confidential.'},
{q:'The new manager\'s ------- to detail impressed everyone in the department.',o:['attentive','attention','attentively','attend'],a:1,e:'Sau sở hữu cách "manager\'s" → danh từ. Cụm cố định: <b>attention to detail</b>.'},
{q:'Sales of the product have increased ------- since the advertising campaign began.',o:['steady','steadily','steadiness','steadied'],a:1,e:'Bổ nghĩa động từ "increased" → trạng từ steadily.'},
{q:'The hotel staff were extremely ------- to our requests.',o:['respond','response','responsive','responsively'],a:2,e:'Sau "were extremely" (be + adv) → cần tính từ responsive (nhanh nhạy đáp ứng).'},
{q:'Mr. Kim is a ------- consultant who has worked with many large firms.',o:['success','succeed','successful','successfully'],a:2,e:'"a ___ consultant" → tính từ đứng trước danh từ.'},
{q:'The company will ------- its operations to South America next year.',o:['expansion','expansive','expand','expanding'],a:2,e:'Sau "will" → động từ nguyên mẫu expand.'},
{q:'Due to the ------- of the main road, drivers should use an alternate route.',o:['close','closure','closed','closely'],a:1,e:'"the ___ of" → danh từ closure (sự đóng cửa).'},
{q:'The museum\'s new exhibition is ------- popular with young visitors.',o:['surprise','surprised','surprising','surprisingly'],a:3,e:'Bổ nghĩa cho tính từ "popular" → trạng từ surprisingly.'},
{q:'Customers who are not ------- with their purchase may return it within 30 days.',o:['satisfy','satisfied','satisfying','satisfaction'],a:1,e:'Người cảm thấy hài lòng → tính từ đuôi -ed: <b>satisfied with</b>.'},
{q:'------- for the sales position must have at least two years of experience.',o:['Applicants','Applies','Applicable','Apply'],a:0,e:'Chủ ngữ là người "must have experience" → danh từ chỉ người: Applicants.'},
{q:'The report was written ------- and contained no errors.',o:['care','careful','carefully','carefulness'],a:2,e:'Bổ nghĩa động từ "was written" → trạng từ carefully.'},
{q:'Our ------- with the supplier has lasted for over ten years.',o:['relate','relationship','relative','relatively'],a:1,e:'Sau tính từ sở hữu "Our" → danh từ relationship.'},
{q:'The new policy is expected to have a significant ------- on employee morale.',o:['effect','effective','effectively','effectiveness'],a:0,e:'Cụm cố định <b>have an effect on</b> (có ảnh hưởng tới).'},
{q:'Because of its ------- location, the hotel is popular with business travelers.',o:['convenience','convenient','conveniently','conveniences'],a:1,e:'"its ___ location" → tính từ trước danh từ.'},
{q:'The training session was ------- informative, so many participants asked for more.',o:['high','higher','highly','height'],a:2,e:'"highly + adj" = rất. highly informative, highly recommended, highly qualified.'}
]},
{
id: 'tenses', title: 'Thì động từ (Tenses)', tag: '~2-3 câu/đề',
theory: `
<p>Tìm <b>dấu hiệu thời gian</b> trong câu → chọn thì.</p>
<div class="table-wrap"><table>
<tr><th>Thì</th><th>Dạng</th><th>Dấu hiệu</th></tr>
<tr><td>Hiện tại đơn</td><td>V(s/es)</td><td>every, usually, always, often; lịch trình cố định (<i>The train leaves at 9</i>)</td></tr>
<tr><td>Hiện tại tiếp diễn</td><td>am/is/are + V-ing</td><td>now, currently, at the moment, this week</td></tr>
<tr><td>Hiện tại hoàn thành</td><td>have/has + V3</td><td>since, for, already, yet, recently, so far, <b>over/in the past + thời gian</b></td></tr>
<tr><td>Quá khứ đơn</td><td>V2/-ed</td><td>yesterday, last, ago, in 2020</td></tr>
<tr><td>Quá khứ tiếp diễn</td><td>was/were + V-ing</td><td>while, when (hành động đang xảy ra thì bị cắt ngang)</td></tr>
<tr><td>Quá khứ hoàn thành</td><td>had + V3</td><td>by the time + QKĐ, before/after (việc xảy ra trước)</td></tr>
<tr><td>Tương lai đơn</td><td>will + V</td><td>tomorrow, next, soon, upcoming</td></tr>
<tr><td>Tương lai hoàn thành</td><td>will have + V3</td><td><b>by + mốc tương lai</b>, by the time + HTĐ</td></tr>
</table></div>
<div class="warn">⚠ <b>Mệnh đề thời gian</b> (when, before, after, as soon as, once, until, by the time) nói về tương lai → dùng <b>hiện tại đơn/hiện tại hoàn thành</b>, KHÔNG dùng will. <br><i>Call me as soon as the documents <u>arrive</u>.</i></div>`,
questions: [
{q:'Ms. Patel ------- for the company since 2015.',o:['works','worked','has worked','will work'],a:2,e:'"since 2015" → hiện tại hoàn thành.'},
{q:'The shipment ------- yesterday afternoon.',o:['arrives','arrived','has arrived','will arrive'],a:1,e:'"yesterday" → quá khứ đơn.'},
{q:'By the end of next month, the construction team ------- the new library.',o:['completes','completed','has completed','will have completed'],a:3,e:'"By + mốc tương lai" → tương lai hoàn thành.'},
{q:'Please call me as soon as the documents -------.',o:['arrive','will arrive','arrived','arriving'],a:0,e:'Mệnh đề thời gian (as soon as) chỉ tương lai → dùng hiện tại đơn.'},
{q:'We ------- the budget proposal at the moment.',o:['review','are reviewing','reviewed','have reviewed'],a:1,e:'"at the moment" → hiện tại tiếp diễn.'},
{q:'When the manager arrived, the meeting ------- already -------.',o:['has / started','had / started','was / starting','will / start'],a:1,e:'Việc họp bắt đầu xảy ra TRƯỚC khi quản lý đến (QKĐ) → quá khứ hoàn thành.'},
{q:'The company ------- its annual sales conference in Bangkok every year.',o:['holds','is holding','held','has held'],a:0,e:'"every year" → thói quen, hiện tại đơn.'},
{q:'Over the past five years, the number of online customers ------- significantly.',o:['increases','increased','has increased','will increase'],a:2,e:'"Over the past five years" → hiện tại hoàn thành.'},
{q:'Mr. Lee ------- a report when the power went out.',o:['writes','was writing','has written','is writing'],a:1,e:'Hành động đang diễn ra thì bị cắt ngang (went out) → quá khứ tiếp diễn.'},
{q:'According to the CEO, the new branch ------- next month.',o:['opened','has opened','will open','was opening'],a:2,e:'"next month" → tương lai.'},
{q:'By the time Ms. Gomez joined the firm, it ------- three overseas offices.',o:['opens','has opened','had opened','will open'],a:2,e:'"By the time + QKĐ" → quá khứ hoàn thành.'},
{q:'The flight to Tokyo ------- at 9:30 A.M. tomorrow, so please be at the airport early.',o:['departs','departed','has departed','had departed'],a:0,e:'Lịch trình cố định (tàu, máy bay) → hiện tại đơn dù nói về tương lai.'},
{q:'Sales have risen steadily ------- the new manager took over.',o:['for','since','during','ago'],a:1,e:'"since + mốc/mệnh đề quá khứ" đi với hiện tại hoàn thành.'},
{q:'The board ------- the proposal two weeks ago.',o:['approves','has approved','approved','will approve'],a:2,e:'"ago" → quá khứ đơn (không dùng HTHT với ago).'},
{q:'Mr. Davis will review the contract after he ------- from his business trip.',o:['returns','will return','returned','is returned'],a:0,e:'Mệnh đề thời gian "after" chỉ tương lai → hiện tại đơn.'},
{q:'Our team has ------- finished the first phase of the project.',o:['yet','still','already','ago'],a:2,e:'"has already + V3": đã ... rồi. "yet" dùng cuối câu phủ định/nghi vấn.'}
]},
{
id: 'passive', title: 'Bị động (Passive Voice)', tag: '~2 câu/đề',
theory: `
<p><b>Công thức:</b> <code>be (chia theo thì) + V3</code></p>
<div class="table-wrap"><table>
<tr><th>Thì</th><th>Bị động</th></tr>
<tr><td>Hiện tại đơn</td><td>is/are + V3</td></tr>
<tr><td>Hiện tại tiếp diễn</td><td>is/are <b>being</b> + V3</td></tr>
<tr><td>Hiện tại hoàn thành</td><td>has/have <b>been</b> + V3</td></tr>
<tr><td>Quá khứ đơn</td><td>was/were + V3</td></tr>
<tr><td>Tương lai / modal</td><td>will/can/must/should <b>be</b> + V3</td></tr>
</table></div>
<h3>Cách nhận biết</h3>
<ul>
<li>Sau chỗ trống <b>không có tân ngữ</b> (thường là giới từ, trạng từ hoặc dấu chấm) → bị động.</li>
<li>Chủ ngữ là <b>vật</b> không tự làm hành động (<i>The report ___ to all staff</i>).</li>
<li>Sau chỗ trống có tân ngữ (danh từ) → thường là chủ động.</li>
</ul>
<div class="warn">⚠ Nội động từ <b>KHÔNG có bị động</b>: occur, happen, arrive, rise, take place, appear, exist. ❌ <i>was occurred</i></div>
<div class="tip">💡 Cụm bị động hay gặp: <i>be required to, be expected to, be scheduled to, be advised to, be encouraged to, be supposed to, be located in, be designed for</i>.</div>`,
questions: [
{q:'All employees ------- to attend the safety workshop on Friday.',o:['require','are required','requiring','have required'],a:1,e:'Nhân viên được yêu cầu → bị động <b>be required to V</b>.'},
{q:'The new product line ------- at the trade show next month.',o:['will introduce','will be introduced','introduced','is introducing'],a:1,e:'Sản phẩm được giới thiệu, không có tân ngữ sau chỗ trống → bị động tương lai.'},
{q:'The conference room ------- right now, so please use Room B.',o:['is cleaning','cleans','is being cleaned','has cleaned'],a:2,e:'"right now" + phòng được dọn → bị động tiếp diễn: is being cleaned.'},
{q:'The annual report ------- to all shareholders last week.',o:['sent','was sent','has sent','sends'],a:1,e:'"last week" + báo cáo được gửi → bị động quá khứ.'},
{q:'The festival will ------- in the city park this weekend.',o:['be taken place','take place','be taking placed','taken place'],a:1,e:'"take place" là nội động từ, không có bị động.'},
{q:'Ms. Nakamura ------- the Employee of the Year award by the CEO.',o:['gave','was given','giving','has given'],a:1,e:'Bà ấy ĐƯỢC trao giải "by the CEO" → bị động was given.'},
{q:'Several complaints ------- since the new policy was introduced.',o:['have received','have been received','were receiving','receive'],a:1,e:'"since" → HTHT; lời phàn nàn được nhận → have been received.'},
{q:'Our manager ------- the new hires to complete their paperwork by Friday.',o:['asked','was asked','has been asked','asking'],a:0,e:'Có tân ngữ "the new hires" ngay sau → chủ động: asked sb to V.'},
{q:'The packages must ------- before noon.',o:['deliver','be delivering','be delivered','delivered'],a:2,e:'Modal + be + V3: must be delivered.'},
{q:'Mr. Romero\'s proposal ------- by the committee at yesterday\'s meeting.',o:['rejected','was rejected','has rejected','rejects'],a:1,e:'"by the committee" + yesterday → bị động quá khứ.'},
{q:'The price increase ------- unexpectedly last quarter.',o:['was occurred','occurred','has been occurred','is occurring'],a:1,e:'"occur" là nội động từ → không có bị động; "last quarter" → quá khứ đơn.'},
{q:'Visitors are ------- to wear safety helmets in the factory.',o:['advise','advising','advised','advice'],a:2,e:'be advised to V = được khuyên nên.'},
{q:'The renovation of the lobby is expected ------- by the end of May.',o:['to complete','to be completed','completing','completed'],a:1,e:'Việc cải tạo ĐƯỢC hoàn thành → to be completed.'},
{q:'The software company ------- a new app that helps users manage their budgets.',o:['has developed','has been developed','was developed','be developed'],a:0,e:'Có tân ngữ "a new app" → chủ động.'},
{q:'Applications ------- after the deadline will not be considered.',o:['receive','receiving','received','are received'],a:2,e:'Rút gọn mệnh đề quan hệ bị động: Applications (which are) received → received.'},
{q:'The new parking rules ------- to all employees by e-mail tomorrow.',o:['will announce','will be announced','announced','announcing'],a:1,e:'Quy định ĐƯỢC thông báo + tomorrow → will be announced.'}
]},
{
id: 'agreement', title: 'Hòa hợp chủ ngữ – động từ', tag: '~1-2 câu/đề',
theory: `
<p>Tìm <b>chủ ngữ chính</b> (bỏ qua cụm giới từ, mệnh đề chen giữa) rồi chia động từ.</p>
<div class="table-wrap"><table>
<tr><th>Động từ SỐ ÍT</th><th>Động từ SỐ NHIỀU</th></tr>
<tr><td>each / every / either / neither + N số ít<br>Each of the + N số nhiều<br><b>The number of</b> + N<br>V-ing / To V làm chủ ngữ<br>N không đếm được: information, equipment, furniture, news, advice<br>Tên công ty, tựa sách, số tiền, khoảng thời gian</td><td>Both A and B<br><b>A number of</b> + N<br>N số nhiều; người (staff, personnel, people)<br>The + adj (the rich)</td></tr>
</table></div>
<ul>
<li><code>A, along with / as well as / together with B</code> → chia theo <b>A</b>.</li>
<li><code>Either A or B / Neither A nor B / Not only A but also B</code> → chia theo <b>B</b> (chủ ngữ gần).</li>
<li>Mệnh đề quan hệ: <i>employees who <u>work</u></i> → chia theo danh từ đứng trước who/which.</li>
<li><code>There is/are + N</code> → chia theo N phía sau.</li>
</ul>
<div class="tip">💡 Bẫy thường gặp: <i>The list <s>of items</s> <b>is</b>...</i> — gạch bỏ cụm "of + N" để thấy chủ ngữ thật.</div>`,
questions: [
{q:'The list of recommended suppliers ------- on the company website.',o:['is posted','are posted','post','posting'],a:0,e:'Chủ ngữ chính là "The list" (số ít), "of recommended suppliers" chỉ là cụm bổ nghĩa.'},
{q:'Each of the applicants ------- an interview next week.',o:['have','has','having','are having'],a:1,e:'"Each of the + N số nhiều" → động từ số ít.'},
{q:'A number of employees ------- volunteered to help at the charity event.',o:['has','have','is','was'],a:1,e:'"A number of + N số nhiều" (nhiều ...) → động từ số nhiều.'},
{q:'The number of visitors to the museum ------- increased by 20 percent.',o:['have','has','are','were'],a:1,e:'"The number of" (con số) → số ít.'},
{q:'Reviewing customer feedback ------- an important part of our process.',o:['is','are','were','have been'],a:0,e:'V-ing làm chủ ngữ → số ít.'},
{q:'Neither the manager nor the assistants ------- aware of the schedule change.',o:['was','is','were','has been'],a:2,e:'Neither A nor B → chia theo B "the assistants" (số nhiều).'},
{q:'The new equipment ------- delivered to the laboratory yesterday.',o:['were','was','are','have been'],a:1,e:'"equipment" không đếm được → số ít; yesterday → was.'},
{q:'Every room in the hotel ------- free wireless Internet access.',o:['offer','offers','offering','are offered'],a:1,e:'"Every + N số ít" → động từ số ít.'},
{q:'The employees who ------- in the Tokyo office will receive a bonus.',o:['works','work','working','has worked'],a:1,e:'"who" thay cho "employees" (số nhiều) → work.'},
{q:'The information in these documents ------- confidential.',o:['is','are','were','be'],a:0,e:'"information" không đếm được → is.'},
{q:'Ms. Chang, along with her two assistants, ------- to the conference in Paris.',o:['are going','is going','go','have gone'],a:1,e:'"A, along with B" → chia theo A (Ms. Chang, số ít).'},
{q:'The results of the survey ------- that most customers want longer opening hours.',o:['shows','is showing','show','has shown'],a:2,e:'Chủ ngữ "The results" số nhiều → show.'},
{q:'There ------- several reasons for the delay in production.',o:['is','was','are','has been'],a:2,e:'There + be chia theo danh từ sau: "several reasons" → are.'},
{q:'Both the director and her assistant ------- fluent in Japanese.',o:['is','are','was','has been'],a:1,e:'Both A and B → số nhiều.'},
{q:'Thirty dollars ------- a reasonable price for this service.',o:['are','is','were','have been'],a:1,e:'Số tiền xem như một khối → số ít.'},
{q:'The furniture in the lobby ------- replaced last month.',o:['were','was','are','have'],a:1,e:'"furniture" không đếm được → was.'}
]},
{
id: 'pronouns', title: 'Đại từ (Pronouns)', tag: '~1-2 câu/đề',
theory: `
<div class="table-wrap"><table>
<tr><th>Chủ ngữ</th><th>Tân ngữ</th><th>TT sở hữu (+N)</th><th>ĐT sở hữu (đứng một mình)</th><th>Phản thân</th></tr>
<tr><td>I</td><td>me</td><td>my</td><td>mine</td><td>myself</td></tr>
<tr><td>you</td><td>you</td><td>your</td><td>yours</td><td>yourself/yourselves</td></tr>
<tr><td>he</td><td>him</td><td>his</td><td>his</td><td>himself</td></tr>
<tr><td>she</td><td>her</td><td>her</td><td>hers</td><td>herself</td></tr>
<tr><td>it</td><td>it</td><td>its</td><td>—</td><td>itself</td></tr>
<tr><td>we</td><td>us</td><td>our</td><td>ours</td><td>ourselves</td></tr>
<tr><td>they</td><td>them</td><td>their</td><td>theirs</td><td>themselves</td></tr>
</table></div>
<ul>
<li>Trước <b>danh từ</b> → tính từ sở hữu (<i>her assistant</i>).</li>
<li>Sau <b>động từ / giới từ</b> → tân ngữ (<i>contact me</i>).</li>
<li>Thay cho "TT sở hữu + N" đã nhắc → đại từ sở hữu (<i>Her proposal was approved, but <u>mine</u> was not</i>).</li>
<li><b>Phản thân</b>: chủ ngữ = tân ngữ, hoặc nhấn mạnh (<i>The CEO <u>herself</u> will attend</i>). <code>by oneself</code> = một mình. <code>on one's own</code> = tự mình.</li>
<li><code>those who</code> = những người mà; <code>those of</code> thay cho N số nhiều đã nhắc (<i>Our prices are lower than <u>those</u> of our competitors</i>); <code>that of</code> thay N số ít/không đếm được.</li>
</ul>`,
questions: [
{q:'Ms. Lin asked ------- assistant to prepare the slides for the presentation.',o:['she','her','hers','herself'],a:1,e:'Trước danh từ "assistant" → tính từ sở hữu her.'},
{q:'The sales team completed the project by ------- without any outside help.',o:['them','their','themselves','theirs'],a:2,e:'"by oneself" = tự mình, một mình → by themselves.'},
{q:'If you have any questions, please contact Mr. Ito or ------- directly.',o:['I','me','my','mine'],a:1,e:'Sau động từ "contact" → tân ngữ me.'},
{q:'Our prices are lower than ------- of our main competitors.',o:['that','those','these','this'],a:1,e:'Thay cho "prices" (số nhiều) → those of.'},
{q:'The laptop on the desk is not mine; it is -------.',o:['him','his','he','himself'],a:1,e:'Đứng một mình thay "his laptop" → đại từ sở hữu his.'},
{q:'------- who wish to attend the workshop should register by Friday.',o:['They','Those','Them','Their'],a:1,e:'"Those who" = những người mà.'},
{q:'The CEO ------- will announce the results at the meeting.',o:['her','hers','herself','she'],a:2,e:'Phản thân nhấn mạnh: chính CEO sẽ công bố.'},
{q:'The two companies agreed to share resources with -------.',o:['another','one other','each other','the other'],a:2,e:'"each other" = lẫn nhau (2 đối tượng).'},
{q:'The managers presented ------- ideas to the board.',o:['they','them','their','theirs'],a:2,e:'Trước danh từ "ideas" → their.'},
{q:'Employees should keep ------- passwords confidential.',o:['they','their','them','themselves'],a:1,e:'Trước danh từ "passwords" → their.'},
{q:'Ms. Garcia\'s proposal was approved, but ------- was rejected.',o:['my','me','mine','I'],a:2,e:'mine = my proposal.'},
{q:'The director thanked the staff and told ------- that they had done excellent work.',o:['they','them','their','themselves'],a:1,e:'Sau động từ "told" → tân ngữ them.'},
{q:'Ms. Wu prefers to work on ------- own rather than in a group.',o:['she','her','hers','herself'],a:1,e:'Cụm "on one\'s own" → on her own.'},
{q:'The company\'s profits this year are higher than ------- of last year.',o:['that','those','it','them'],a:1,e:'"profits" số nhiều → those.'},
{q:'The quality of our products is better than ------- of our competitors.',o:['that','those','they','them'],a:0,e:'Thay cho "the quality" (không đếm được) → that of.'},
{q:'Mr. Holt introduced ------- to the new team members on his first day.',o:['him','his','himself','he'],a:2,e:'Chủ ngữ và tân ngữ là một người → phản thân himself.'}
]},
{
id: 'prepositions', title: 'Giới từ (Prepositions)', tag: '~3-4 câu/đề',
theory: `
<h3>Thời gian</h3>
<div class="table-wrap"><table>
<tr><td><b>at</b> + giờ</td><td><b>on</b> + ngày/thứ</td><td><b>in</b> + tháng/năm/mùa/buổi</td></tr>
<tr><td><b>by</b> = trước/chậm nhất (deadline)</td><td><b>until</b> = cho đến tận (kéo dài)</td><td><b>within</b> = trong vòng</td></tr>
<tr><td><b>during</b> + N (trong suốt)</td><td><b>for</b> + khoảng thời gian</td><td><b>since</b> + mốc thời gian</td></tr>
<tr><td><b>throughout</b> = suốt</td><td><b>upon / on</b> + N/V-ing = ngay khi</td><td><b>prior to</b> = before</td></tr>
</table></div>
<h3>Nơi chốn</h3>
<p><i>across from</i> (đối diện), <i>next to/beside</i>, <i>between</i> (2), <i>among</i> (≥3), <i>throughout the world</i>, <i>along the river</i>.</p>
<h3>Giới từ hay gặp khác</h3>
<p><i>according to, instead of, regardless of, despite, apart from, except (for), via, per, along with, in addition to, on behalf of</i>.</p>
<h3>Collocation tính từ/động từ + giới từ</h3>
<p><i>responsible for, eligible for, interested in, familiar with, comply with, depend on, consist of, apply for, aware of, capable of, similar to, contribute to, participate in, specialize in</i>.</p>
<div class="tip">💡 <b>by</b> vs <b>until</b>: "Submit <u>by</u> Friday" (hạn chót, hành động 1 lần) — "The store is open <u>until</u> 10 P.M." (trạng thái kéo dài).</div>`,
questions: [
{q:'Please submit your expense reports ------- Friday at the latest.',o:['by','until','since','at'],a:0,e:'Hạn chót "at the latest" → by.'},
{q:'The store will remain open ------- 10 P.M. during the holiday season.',o:['by','until','on','since'],a:1,e:'Trạng thái kéo dài (remain open) → until.'},
{q:'The meeting will be held ------- Monday morning.',o:['in','at','on','for'],a:2,e:'on + ngày cụ thể (Monday morning).'},
{q:'All orders are shipped ------- 48 hours of payment.',o:['within','between','since','among'],a:0,e:'within + khoảng thời gian = trong vòng.'},
{q:'Mobile phones must be turned off ------- the performance.',o:['while','during','when','meanwhile'],a:1,e:'Sau chỗ trống là danh từ → giới từ during (while là liên từ).'},
{q:'The bank is located ------- from the post office.',o:['across','opposite','next','between'],a:0,e:'"across from" = đối diện.'},
{q:'------- the new policy, all visitors must sign in at the front desk.',o:['Instead of','According to','In spite of','Except'],a:1,e:'according to = theo (quy định).'},
{q:'The award will be shared ------- the three members of the design team.',o:['between','among','with','along'],a:1,e:'Ba người trở lên → among.'},
{q:'Ms. Ruiz has been the head of the department ------- 2019.',o:['for','since','from','in'],a:1,e:'HTHT + mốc thời gian → since.'},
{q:'Mr. Tanaka is responsible ------- training all new employees.',o:['to','of','for','with'],a:2,e:'responsible for + V-ing/N.'},
{q:'------- arrival at the hotel, guests will receive a welcome drink.',o:['Upon','Into','Over','Along'],a:0,e:'Upon + N = ngay khi.'},
{q:'The conference attracted participants from ------- the world.',o:['throughout','among','between','within'],a:0,e:'from throughout the world = từ khắp thế giới.'},
{q:'Please read the instructions carefully ------- using the machine.',o:['before','until','since','by'],a:0,e:'before + V-ing = trước khi.'},
{q:'The tickets cost $25 ------- person.',o:['per','each','by','with'],a:0,e:'per person = mỗi người.'},
{q:'All employees must comply ------- the company\'s dress code.',o:['to','with','for','on'],a:1,e:'comply with = tuân thủ.'},
{q:'The tour package includes hotel accommodation ------- meals.',o:['in addition','along with','as well','besides of'],a:1,e:'along with + N = cùng với. "in addition" cần "to", "besides" không có "of".'},
{q:'Ms. Novak is familiar ------- the new accounting software.',o:['to','with','about','at'],a:1,e:'be familiar with = quen thuộc với.'}
]},
{
id: 'connectors', title: 'Liên từ, giới từ & trạng từ liên kết', tag: '~3-4 câu/đề (Part 5 + 6)',
theory: `
<p><b>Quy tắc vàng:</b> nhìn sau chỗ trống —
<b>mệnh đề (S + V)</b> → liên từ · <b>danh từ/V-ing</b> → giới từ · <b>đầu câu + dấu phẩy, nối 2 câu riêng</b> → trạng từ liên kết.</p>
<div class="table-wrap"><table>
<tr><th>Nghĩa</th><th>Liên từ + S + V</th><th>Giới từ + N/V-ing</th><th>Trạng từ liên kết</th></tr>
<tr><td>Mặc dù</td><td>although, though, even though</td><td>despite, in spite of</td><td>nevertheless, nonetheless</td></tr>
<tr><td>Vì</td><td>because, since, as</td><td>because of, due to, owing to</td><td>—</td></tr>
<tr><td>Kết quả</td><td>so</td><td>—</td><td>therefore, consequently, as a result, thus</td></tr>
<tr><td>Tương phản</td><td>while, whereas, but</td><td>unlike</td><td>however, on the other hand, in contrast</td></tr>
<tr><td>Thêm vào</td><td>and</td><td>in addition to, besides</td><td>moreover, furthermore, in addition, also</td></tr>
<tr><td>Điều kiện</td><td>if, unless, as long as, provided that, in case</td><td>in case of, in the event of</td><td>otherwise (nếu không thì)</td></tr>
<tr><td>Mục đích</td><td>so that, in order that</td><td>in order to / so as to + V</td><td>—</td></tr>
<tr><td>Thời gian</td><td>when, while, before, after, once, until, as soon as</td><td>during, before, after, prior to, upon</td><td>meanwhile, afterward, then</td></tr>
</table></div>
<div class="tip">💡 <code>not ... until</code> = mãi đến khi ... mới. <i>He won't sign <u>until</u> he reads the contract.</i></div>`,
questions: [
{q:'------- the weather was bad, the outdoor concert was held as planned.',o:['Despite','Although','However','Because of'],a:1,e:'Sau chỗ trống là mệnh đề "the weather was bad" + nghĩa nhượng bộ → Although.'},
{q:'------- the heavy traffic, Mr. Lim arrived at the meeting on time.',o:['Although','Even though','In spite of','Nevertheless'],a:2,e:'Sau là cụm danh từ "the heavy traffic" → giới từ In spite of.'},
{q:'The flight was delayed ------- a mechanical problem.',o:['because','because of','since','so'],a:1,e:'+ danh từ → because of.'},
{q:'Sales were lower than expected this quarter. -------, the company still made a profit.',o:['Although','Despite','However','Because'],a:2,e:'Đầu câu + dấu phẩy, nối ý tương phản giữa 2 câu → However.'},
{q:'Please keep your receipt ------- you need to return the item.',o:['in case','in case of','despite','so that'],a:0,e:'+ mệnh đề, nghĩa "phòng khi" → in case.'},
{q:'The project will be completed on time ------- no unexpected problems occur.',o:['unless','as long as','despite','otherwise'],a:1,e:'as long as = miễn là. "unless" (trừ khi) sai nghĩa.'},
{q:'You must register by Friday; -------, you will not be able to attend.',o:['otherwise','unless','therefore','moreover'],a:0,e:'otherwise = nếu không thì.'},
{q:'------- the CEO arrives, the press conference will begin.',o:['During','As soon as','Prior to','Upon'],a:1,e:'+ mệnh đề → liên từ thời gian As soon as.'},
{q:'The company hired additional staff ------- it could handle the increase in orders.',o:['so that','in order to','because of','such as'],a:0,e:'+ mệnh đề chỉ mục đích → so that. (in order to + V)'},
{q:'Ms. Silva is an excellent manager. -------, she speaks four languages fluently.',o:['Moreover','Nevertheless','Otherwise','Instead'],a:0,e:'Bổ sung thêm ý tích cực → Moreover.'},
{q:'Customers can pay by credit card ------- by bank transfer.',o:['and','or','but','nor'],a:1,e:'Lựa chọn → or.'},
{q:'------- some employees prefer working from home, others enjoy coming to the office.',o:['Because','While','Despite','Therefore'],a:1,e:'While = trong khi (tương phản 2 vế).'},
{q:'The new model is more expensive; -------, it is more energy-efficient.',o:['however','because','although','unless'],a:0,e:'Sau dấu chấm phẩy + dấu phẩy → trạng từ liên kết however.'},
{q:'Production was stopped ------- the machines were being repaired.',o:['during','while','despite','meanwhile'],a:1,e:'+ mệnh đề → liên từ while.'},
{q:'Mr. Grant will not approve the budget ------- the figures are checked again.',o:['until','if','because','so'],a:0,e:'not ... until = mãi đến khi ... mới.'},
{q:'------- its small size, the device is very powerful.',o:['Although','Despite','Even if','However'],a:1,e:'+ cụm danh từ "its small size" → Despite.'},
{q:'The order was not shipped on time. -------, the customer requested a refund.',o:['As a result','Even though','Because','Despite'],a:0,e:'Kết quả, đầu câu + dấu phẩy → As a result.'}
]},
{
id: 'relative', title: 'Mệnh đề quan hệ', tag: '~1-2 câu/đề',
theory: `
<div class="table-wrap"><table>
<tr><th>Đại từ</th><th>Thay cho</th><th>Sau nó là</th></tr>
<tr><td><b>who</b></td><td>người (chủ ngữ)</td><td>động từ: <i>the man <u>who</u> called</i></td></tr>
<tr><td><b>whom</b></td><td>người (tân ngữ)</td><td>S + V: <i>the man <u>whom</u> we hired</i></td></tr>
<tr><td><b>which</b></td><td>vật</td><td>V hoặc S + V; dùng được sau dấu phẩy & giới từ</td></tr>
<tr><td><b>that</b></td><td>người/vật</td><td>❌ không sau dấu phẩy, ❌ không sau giới từ</td></tr>
<tr><td><b>whose</b></td><td>sở hữu</td><td><b>danh từ</b>: <i>the company <u>whose</u> CEO...</i></td></tr>
<tr><td><b>where</b></td><td>nơi chốn (= in/at which)</td><td>mệnh đề đầy đủ</td></tr>
<tr><td><b>when</b></td><td>thời gian</td><td>mệnh đề đầy đủ</td></tr>
</table></div>
<h3>Rút gọn mệnh đề quan hệ</h3>
<ul>
<li>Chủ động → <b>V-ing</b>: <i>Employees (who are) <u>participating</u> in...</i></li>
<li>Bị động → <b>V3</b>: <i>Products (which are) <u>made</u> in Vietnam...</i></li>
</ul>
<div class="tip">💡 Sau chỗ trống là danh từ không có mạo từ → nghĩ ngay tới <b>whose</b>.</div>`,
questions: [
{q:'The employee ------- won the award has worked here for ten years.',o:['who','which','whose','whom'],a:0,e:'Người, làm chủ ngữ cho "won" → who.'},
{q:'The report, ------- was published last week, shows a rise in sales.',o:['that','which','who','what'],a:1,e:'Vật, sau dấu phẩy → which (không dùng that).'},
{q:'Mr. Owens, ------- office is on the fifth floor, is the head of the legal team.',o:['who','whom','whose','which'],a:2,e:'Sau chỗ trống là danh từ "office" → whose.'},
{q:'The candidate ------- we interviewed yesterday has excellent qualifications.',o:['whom','whose','which','what'],a:0,e:'Người, làm tân ngữ (we interviewed + ___) → whom.'},
{q:'This is the hotel ------- the conference will be held.',o:['which','where','when','who'],a:1,e:'Nơi chốn + mệnh đề đầy đủ → where.'},
{q:'Employees ------- in the training program must submit a form by Friday.',o:['participate','participating','participated','are participating'],a:1,e:'Rút gọn chủ động: who are participating → participating.'},
{q:'The products ------- in this factory are exported to Europe.',o:['making','make','made','are made'],a:2,e:'Rút gọn bị động: which are made → made.'},
{q:'The manager ------- I report to is on vacation this week.',o:['which','whose','whom','what'],a:2,e:'Người, làm tân ngữ của "report to" → whom.'},
{q:'The day ------- the new store opened was very busy.',o:['when','where','which','who'],a:0,e:'Thời gian + mệnh đề đầy đủ → when.'},
{q:'We need a machine ------- can print in color.',o:['who','which','whom','whose'],a:1,e:'Vật làm chủ ngữ → which.'},
{q:'Ms. Lee is the person ------- you should contact about payroll.',o:['whom','which','whose','where'],a:0,e:'Người, tân ngữ của "contact" → whom.'},
{q:'The building in ------- our office is located was built in 1920.',o:['that','which','where','whom'],a:1,e:'Sau giới từ "in" + vật → which.'},
{q:'Anyone ------- wishes to join the tour should sign up at the front desk.',o:['who','whom','which','whose'],a:0,e:'Người, làm chủ ngữ cho "wishes" → who.'},
{q:'The company, ------- headquarters are in Seoul, has offices in 20 countries.',o:['which','whose','that','where'],a:1,e:'+ danh từ "headquarters" → whose.'},
{q:'Visitors ------- the museum on weekends should expect long lines.',o:['visit','visiting','visited','are visiting'],a:1,e:'Rút gọn chủ động: who visit → visiting.'},
{q:'The documents ------- to the contract must be signed by both parties.',o:['attach','attaching','attached','are attached'],a:2,e:'Tài liệu ĐƯỢC đính kèm → rút gọn bị động attached.'}
]},
{
id: 'verbforms', title: 'To V / V-ing / Phân từ', tag: '~2 câu/đề',
theory: `
<div class="table-wrap"><table>
<tr><th>+ To V</th><th>+ V-ing</th><th>+ O + to V</th></tr>
<tr><td>want, plan, decide, agree, hope, expect, offer, refuse, fail, afford, intend, aim, seek, strive, promise, need</td><td>enjoy, avoid, consider, suggest, recommend, finish, mind, postpone, delay, keep, include, deny, risk, discontinue</td><td>ask, tell, allow, require, encourage, invite, remind, advise, enable, urge, permit, instruct</td></tr>
</table></div>
<ul>
<li><b>Giới từ + V-ing</b>: <i>look forward <u>to</u> working, be committed to providing, be dedicated to, be used to, object to, in addition to, before/after/without + V-ing</i>.</li>
<li><code>make / let / have + O + V nguyên mẫu</code>: <i>had his assistant <u>make</u> the reservations</i>.</li>
<li>Mục đích: <code>(In order) to + V</code> đầu câu.</li>
<li><b>Tính từ phân từ:</b> -ing = gây ra cảm xúc / bản chất sự vật (<i>a confusing manual</i>); -ed = người cảm thấy (<i>confused staff</i>).</li>
<li><b>Mệnh đề phân từ đầu câu</b>: chủ động → V-ing (<i><u>Reviewing</u> the report, she noticed...</i>); bị động → V3 (<i><u>Approved</u> by the board, the plan...</i>).</li>
</ul>`,
questions: [
{q:'The company plans ------- a new factory in Vietnam.',o:['build','building','to build','built'],a:2,e:'plan + to V.'},
{q:'Mr. Hill suggested ------- the meeting until next week.',o:['postpone','postponing','to postpone','postponed'],a:1,e:'suggest + V-ing.'},
{q:'We look forward to ------- with you again.',o:['work','working','worked','be working'],a:1,e:'"to" ở đây là giới từ → look forward to + V-ing.'},
{q:'The manager asked all employees ------- their timesheets by Friday.',o:['submit','submitting','to submit','submitted'],a:2,e:'ask + O + to V.'},
{q:'The results of the survey were very -------.',o:['surprise','surprised','surprising','surprisingly'],a:2,e:'Kết quả gây ngạc nhiên → -ing.'},
{q:'Customers ------- in the new service can sign up online.',o:['interesting','interested','interest','interests'],a:1,e:'Khách hàng quan tâm → interested in.'},
{q:'------- costs, the company switched to a cheaper supplier.',o:['Reduce','To reduce','Reduced','Reduction'],a:1,e:'Chỉ mục đích → To reduce (= In order to reduce).'},
{q:'The new software enables users ------- data more quickly.',o:['analyze','analyzing','to analyze','analyzed'],a:2,e:'enable + O + to V.'},
{q:'Ms. Ford avoided ------- any decisions before consulting the team.',o:['make','to make','making','made'],a:2,e:'avoid + V-ing.'},
{q:'The director had his assistant ------- the hotel reservations.',o:['make','to make','making','made'],a:0,e:'have + người + V nguyên mẫu.'},
{q:'The firm is committed to ------- high-quality products at low prices.',o:['provide','providing','provided','be provided'],a:1,e:'be committed to + V-ing.'},
{q:'The staff found the new procedures -------.',o:['confuse','confused','confusing','confusion'],a:2,e:'find + O + adj; thủ tục gây bối rối → confusing.'},
{q:'Mr. Diaz agreed ------- the project while his manager was away.',o:['oversee','overseeing','to oversee','oversaw'],a:2,e:'agree + to V.'},
{q:'------- the report, Ms. Kato noticed several errors.',o:['Review','Reviewing','Reviewed','To reviewing'],a:1,e:'Mệnh đề phân từ chủ động (Ms. Kato review) → Reviewing.'},
{q:'The committee is considering ------- the deadline by two weeks.',o:['extend','to extend','extending','extended'],a:2,e:'consider + V-ing.'},
{q:'------- by the board, the plan will be implemented next year.',o:['Approving','Approved','To approve','Approve'],a:1,e:'Kế hoạch ĐƯỢC phê duyệt → phân từ bị động Approved.'},
{q:'The new policy allows employees ------- from home twice a week.',o:['work','working','to work','worked'],a:2,e:'allow + O + to V.'}
]},
{
id: 'comparison', title: 'So sánh (Comparisons)', tag: '~1 câu/đề',
theory: `
<ul>
<li><b>Hơn:</b> adj-er / more + adj + <b>than</b>. <b>Nhất:</b> the adj-est / the most + adj (+ in/of).</li>
<li><b>Bằng:</b> as + adj/adv + as; gấp đôi: <i>twice as large as</i>.</li>
<li>Bổ nghĩa so sánh hơn: <b>much, far, even, still, considerably, significantly, a lot</b> (❌ very).</li>
<li><i>The + so sánh hơn ..., the + so sánh hơn ...</i> = càng ... càng ...</li>
<li>So sánh giữa <b>2 đối tượng</b> → <i>the more ... of the two</i>.</li>
<li><i>one of the + so sánh nhất + N số nhiều</i>.</li>
<li>Bất quy tắc: good/well → better → best; bad → worse → worst; many/much → more → most; little → less → least.</li>
<li><b>fewer</b> + N đếm được, <b>less</b> + N không đếm được.</li>
</ul>
<div class="tip">💡 Thấy <b>than</b> → so sánh hơn. Thấy <b>the ... in/of/ever</b> → so sánh nhất. Thấy <b>as ... as</b> → nguyên mẫu.</div>`,
questions: [
{q:'The new printer is ------- than the old one.',o:['fast','faster','fastest','more fast'],a:1,e:'có "than" → so sánh hơn: faster.'},
{q:'This is the ------- hotel in the city.',o:['more luxurious','most luxurious','luxurious','luxuriously'],a:1,e:'"the ... in the city" → so sánh nhất.'},
{q:'Sales this year were ------- higher than last year.',o:['very','much','more','most'],a:1,e:'Bổ nghĩa so sánh hơn → much (không dùng very).'},
{q:'The second training session was just as ------- as the first one.',o:['useful','more useful','most useful','usefully'],a:0,e:'as + adj nguyên mẫu + as.'},
{q:'Ms. Ito is one of the most ------- employees in the company.',o:['experience','experienced','experiencing','experiences'],a:1,e:'the most + adj (experienced = có kinh nghiệm) + N.'},
{q:'The more you practice, the ------- you will become.',o:['confident','most confident','more confident','confidence'],a:2,e:'Càng ... càng ... → the more ..., the more confident.'},
{q:'Shipping costs were ------- than expected.',o:['low','lower','lowest','the lowest'],a:1,e:'"than expected" → so sánh hơn.'},
{q:'Of all the candidates, Mr. Nguyen has the ------- experience.',o:['much','more','most','many'],a:2,e:'"Of all" → so sánh nhất the most.'},
{q:'The new model uses ------- energy than the previous version.',o:['little','less','least','fewer'],a:1,e:'energy không đếm được + than → less.'},
{q:'Our new office is twice as ------- as the old one.',o:['large','larger','largest','largely'],a:0,e:'twice as + adj nguyên mẫu + as.'},
{q:'Ms. Yang completed the task ------- than anyone else on the team.',o:['quick','quickly','more quickly','most quickly'],a:2,e:'Bổ nghĩa động từ + than → so sánh hơn của trạng từ: more quickly.'},
{q:'This year\'s conference attracted ------- participants than ever before.',o:['much','more','most','many'],a:1,e:'than → more.'},
{q:'Of the two proposals, the second one is the ------- practical.',o:['more','most','much','very'],a:0,e:'So sánh giữa 2 đối tượng → the more.'},
{q:'The store offers the ------- prices in town.',o:['low','lower','lowest','lowly'],a:2,e:'"the ... in town" → so sánh nhất.'},
{q:'Our service is ------- better than that of our competitors.',o:['significant','significantly','significance','more significant'],a:1,e:'Bổ nghĩa cho "better" → trạng từ significantly.'},
{q:'There were ------- complaints this month than last month.',o:['less','fewer','little','least'],a:1,e:'complaints đếm được, số nhiều → fewer.'}
]},
{
id: 'conditionals', title: 'Câu điều kiện & giả định', tag: '~1-2 câu/đề',
theory: `
<div class="table-wrap"><table>
<tr><th>Loại</th><th>Mệnh đề If</th><th>Mệnh đề chính</th><th>Đảo ngữ (bỏ If)</th></tr>
<tr><td>1 (có thể xảy ra)</td><td>If + HTĐ</td><td>will/can/may + V; hoặc câu mệnh lệnh <i>please...</i></td><td><b>Should</b> + S + V</td></tr>
<tr><td>2 (trái hiện tại)</td><td>If + QKĐ (were)</td><td>would/could + V</td><td><b>Were</b> + S + ...</td></tr>
<tr><td>3 (trái quá khứ)</td><td>If + had V3</td><td>would have + V3</td><td><b>Had</b> + S + V3</td></tr>
</table></div>
<ul>
<li><b>unless</b> = if not; <b>provided (that) / as long as</b> = miễn là; <b>in case</b> = phòng khi.</li>
<li><b>Giả định:</b> <code>recommend / suggest / request / require / insist / ask + that + S + V nguyên mẫu</code><br>
<code>It is important / essential / necessary / imperative / vital + that + S + V nguyên mẫu</code><br>
<i>The manager requested that every employee <u>submit</u> (❌ submits) the form.</i></li>
</ul>
<div class="tip">💡 Email TOEIC rất hay dùng: <i><b>Should you have</b> any questions, please contact me.</i></div>`,
questions: [
{q:'If you ------- any questions, please contact our customer service team.',o:['have','had','will have','having'],a:0,e:'Loại 1: If + HTĐ, câu mệnh lệnh.'},
{q:'If the company ------- more staff, it could finish the project sooner.',o:['hires','hired','has hired','will hire'],a:1,e:'Mệnh đề chính "could finish" → loại 2: If + QKĐ.'},
{q:'If we had left earlier, we ------- the train.',o:['would catch','will catch','would have caught','caught'],a:2,e:'If + had V3 → loại 3: would have V3.'},
{q:'------- you need further assistance, please call me at extension 302.',o:['Unless','Should','Had','Were'],a:1,e:'Đảo ngữ loại 1: Should + S + V = If you need.'},
{q:'The manager requested that every employee ------- the form by Monday.',o:['submits','submit','submitted','submitting'],a:1,e:'Giả định sau "request that" → V nguyên mẫu.'},
{q:'It is essential that the report ------- before the board meeting.',o:['is completed','be completed','completes','will be completed'],a:1,e:'It is essential that + S + V nguyên mẫu (bị động: be V3).'},
{q:'------- the weather been better, the event would have been held outdoors.',o:['If','Should','Had','Were'],a:2,e:'Đảo ngữ loại 3: Had + S + V3.'},
{q:'You will not receive a refund ------- you present the original receipt.',o:['if','unless','provided','as long as'],a:1,e:'unless = trừ khi.'},
{q:'The discount applies ------- the order is placed before May 1.',o:['unless','otherwise','provided that','despite'],a:2,e:'provided that = miễn là, với điều kiện.'},
{q:'If I ------- you, I would accept the job offer.',o:['am','was being','were','had'],a:2,e:'Loại 2 với be → were.'},
{q:'The consultant recommended that the company ------- its website.',o:['updates','update','updated','will update'],a:1,e:'recommend that + S + V nguyên mẫu.'},
{q:'------- I in your position, I would ask for a raise.',o:['Were','Had','Should','If'],a:0,e:'Đảo ngữ loại 2: Were + S.'},
{q:'If the shipment ------- tomorrow, we will start production on Friday.',o:['arrives','will arrive','arrived','would arrive'],a:0,e:'Loại 1: If + HTĐ, will + V.'},
{q:'Had Ms. Park known about the traffic, she ------- an earlier train.',o:['takes','will take','would have taken','had taken'],a:2,e:'Đảo ngữ loại 3 → would have V3.'},
{q:'It is important that every visitor ------- a badge at all times.',o:['wear','wears','wore','wearing'],a:0,e:'Giả định → V nguyên mẫu.'}
]},
{
id: 'quantifiers', title: 'Lượng từ & another/other', tag: '~1-2 câu/đề',
theory: `
<div class="table-wrap"><table>
<tr><th>+ N đếm được số ít</th><th>+ N đếm được số nhiều</th><th>+ N không đếm được</th><th>Cả hai</th></tr>
<tr><td>each, every, another, either, neither, a/an</td><td>many, few, a few, several, a number of, both, various</td><td>much, little, a little, an amount of, a great deal of</td><td>all, most, some, any, no, a lot of, plenty of, other</td></tr>
</table></div>
<ul>
<li><b>few / little</b> = rất ít (tiêu cực); <b>a few / a little</b> = một vài (tích cực).</li>
<li><b>most + N</b> (chung chung) · <b>most of the + N</b> (xác định) · <b>almost all (of) the</b> (❌ almost of).</li>
<li><b>each of / one of / neither of + the + N số nhiều</b> → động từ số ít.</li>
<li><b>another</b> + N số ít (một cái khác) · <b>other</b> + N số nhiều · <b>others</b> (những cái khác, đứng một mình) · <b>the other</b> (cái còn lại trong 2) · <b>the others</b> (những cái còn lại).</li>
<li><b>both</b> (2 cái), <b>either</b> (1 trong 2), <b>neither</b> (không cái nào trong 2), <b>none of</b> (≥3).</li>
</ul>`,
questions: [
{q:'------- employee must complete the safety training.',o:['All','Every','Many','Several'],a:1,e:'+ N số ít "employee" → Every.'},
{q:'We received ------- complaints about the new website.',o:['much','a little','several','every'],a:2,e:'+ N số nhiều đếm được → several.'},
{q:'There is very ------- time left before the deadline.',o:['few','little','many','a few'],a:1,e:'time không đếm được + nghĩa "rất ít" → little.'},
{q:'------- of the participants received a certificate.',o:['Each','Every','Much','Little'],a:0,e:'Each of the + N số nhiều. (Every không đi với "of")'},
{q:'If you need ------- copy of the contract, please let me know.',o:['other','others','another','the others'],a:2,e:'+ N số ít "copy" → another.'},
{q:'------- of the staff have already registered for the workshop.',o:['Most','Almost','Every','Each'],a:0,e:'Most of the + N. (❌ Almost of)'},
{q:'Only ------- customers have tried the new product so far.',o:['a little','a few','much','little'],a:1,e:'customers đếm được → a few.'},
{q:'Some employees prefer to work in the morning, while ------- prefer to work in the evening.',o:['another','other','others','the other'],a:2,e:'Đứng một mình, số nhiều → others.'},
{q:'The company has two branches: one is in Hanoi, and ------- is in Da Nang.',o:['another','other','the other','others'],a:2,e:'Cái còn lại trong 2 → the other.'},
{q:'------- candidate was suitable for the position, so the job was advertised again.',o:['Neither','Either','Both','None'],a:0,e:'Không ai trong 2 ứng viên phù hợp → Neither + N số ít.'},
{q:'We do not have ------- information about the new policy yet.',o:['many','much','a few','several'],a:1,e:'information không đếm được → much.'},
{q:'------- managers attended the meeting, so the decision was postponed.',o:['Few','Little','Much','Every'],a:0,e:'managers đếm được + nghĩa tiêu cực (nên phải hoãn) → Few.'},
{q:'The hotel offers a variety of rooms, ------- of which has a balcony.',o:['every','each','all','many'],a:1,e:'Động từ "has" số ít → each of which.'},
{q:'------- the applicants have been notified of the results.',o:['All','Every','Each','Much'],a:0,e:'All (of) the + N số nhiều + have.'},
{q:'Customers can choose ------- the standard or the premium package.',o:['both','either','neither','whether'],a:1,e:'either A or B.'}
]},
{
id: 'paired', title: 'Cặp liên từ, đảo ngữ & cấu trúc đặc biệt', tag: '~1-2 câu/đề',
theory: `
<h3>Cặp liên từ (nhìn thấy vế này → chọn vế kia)</h3>
<p><b>both</b> A <b>and</b> B · <b>either</b> A <b>or</b> B · <b>neither</b> A <b>nor</b> B · <b>not only</b> A <b>but (also)</b> B · <b>whether</b> A <b>or</b> B · <b>between</b> A <b>and</b> B</p>
<p>A và B phải <b>song song</b> về từ loại (N–N, adj–adj, V-ing–V-ing).</p>
<h3>Cấu trúc</h3>
<ul>
<li><code>so + adj/adv + that</code> · <code>such + (a/an) + adj + N + that</code></li>
<li><code>too + adj + to V</code> (quá ... không thể) · <code>adj + enough + to V</code> · <code>enough + N</code></li>
<li>Sau giới từ dùng <b>whether</b> (❌ if): <i>the decision on whether to...</i></li>
</ul>
<h3>Đảo ngữ (trợ động từ lên trước chủ ngữ)</h3>
<ul>
<li><i>Not only <u>did she meet</u> the deadline, but she also...</i></li>
<li><i>Rarely / Seldom / Never <u>have we seen</u>...</i></li>
<li><i>Only after / Only when ... <u>did</u> + S + V</i></li>
<li><i>Hardly had + S + V3 <b>when</b> ... · No sooner had + S + V3 <b>than</b> ...</i></li>
</ul>`,
questions: [
{q:'The workshop is open to ------- new and experienced employees.',o:['either','both','neither','not only'],a:1,e:'both ... and.'},
{q:'You can contact us either by phone ------- by e-mail.',o:['and','nor','or','but'],a:2,e:'either ... or.'},
{q:'Neither the manager ------- her assistant was available.',o:['or','nor','and','but'],a:1,e:'neither ... nor.'},
{q:'The new phone is not only lightweight ------- durable.',o:['and also','but also','or','as well'],a:1,e:'not only ... but also.'},
{q:'The presentation was ------- interesting that nobody left early.',o:['such','so','too','very'],a:1,e:'so + adj + that.'},
{q:'It was ------- a successful event that the organizers plan to repeat it.',o:['so','such','too','enough'],a:1,e:'such + a + adj + N + that.'},
{q:'Not only ------- the deadline, but she also exceeded expectations.',o:['she met','did she meet','she did meet','met she'],a:1,e:'Not only đầu câu → đảo ngữ: did + S + V.'},
{q:'Rarely ------- such a positive response to a new product.',o:['we have seen','have we seen','we saw','seen we have'],a:1,e:'Rarely đầu câu → đảo ngữ have we seen.'},
{q:'The job requires creativity, patience, and -------.',o:['organize','organized','organization','organizing'],a:2,e:'Song song với 2 danh từ creativity, patience → danh từ organization.'},
{q:'Only after the contract was signed ------- the project officially begin.',o:['did','does','was','had'],a:0,e:'Only after ... → đảo ngữ, động từ "begin" nguyên mẫu → did.'},
{q:'The decision on ------- to open a new branch will be made next month.',o:['if','whether','either','that'],a:1,e:'Sau giới từ "on" + to V → whether.'},
{q:'The room is ------- small to hold 50 people.',o:['so','such','too','enough'],a:2,e:'too + adj + to V = quá ... để có thể.'},
{q:'The budget is not large ------- to cover all the expenses.',o:['too','so','enough','such'],a:2,e:'adj + enough + to V.'},
{q:'Hardly had the meeting started ------- the fire alarm rang.',o:['than','when','then','that'],a:1,e:'Hardly ... when. (No sooner ... than)'},
{q:'The new manager is known for being fair, honest, and -------.',o:['reliable','reliably','reliability','rely'],a:0,e:'Song song với 2 tính từ fair, honest → reliable.'},
{q:'Applicants will be evaluated on ------- their experience and their communication skills.',o:['either','both','whether','neither'],a:1,e:'both A and B.'}
]},
{
id: 'vocabcol', title: 'Từ vựng & collocation Part 5', tag: '~10-12 câu/đề – phần khó nhất',
theory: `
<p>Khoảng 1/3 Part 5 hỏi <b>nghĩa từ</b>: 4 đáp án cùng từ loại. Cách làm:</p>
<ol>
<li>Đọc cả câu, tìm <b>từ khóa đi kèm</b> chỗ trống (collocation).</li>
<li>Loại đáp án sai ngữ pháp trước (giới từ đi kèm, tân ngữ).</li>
<li>Nếu chưa chắc → chọn đáp án hợp ngữ cảnh kinh doanh nhất, <b>không mất quá 30 giây</b>.</li>
</ol>
<h3>Collocation phải thuộc</h3>
<div class="table-wrap"><table>
<tr><td>meet / miss a deadline</td><td>place an order</td><td>make a reservation</td><td>conduct a survey</td></tr>
<tr><td>reach an agreement</td><td>take precautions</td><td>address a concern</td><td>raise funds</td></tr>
<tr><td>deliver a speech</td><td>extend a contract / deadline</td><td>at your earliest convenience</td><td>subject to change</td></tr>
<tr><td>extensive experience</td><td>prompt reply</td><td>conveniently located</td><td>high demand</td></tr>
</table></div>
<div class="tip">💡 Cách tốt nhất để lên điểm phần này: học bộ từ ở trang <a href="vocab.html">Từ vựng</a> mỗi ngày, chú ý cột <i>collocation</i>.</div>`,
questions: [
{q:'Please complete the form and return it at your earliest -------.',o:['convenience','comfort','availability','opportunity'],a:0,e:'Cụm cố định: at your earliest convenience = sớm nhất khi bạn có thể.'},
{q:'The team worked late to ------- the deadline.',o:['meet','reach','make','achieve'],a:0,e:'meet a deadline = kịp hạn chót.'},
{q:'We would like to ------- an order for 300 notebooks.',o:['do','place','take','give'],a:1,e:'place an order = đặt hàng.'},
{q:'The marketing department will ------- a survey to find out what customers think.',o:['conduct','perform','make','hold'],a:0,e:'conduct a survey = tiến hành khảo sát.'},
{q:'Ms. Allen was ------- the Employee of the Month award for her excellent work.',o:['given','taken','won','received'],a:0,e:'be given an award = được trao giải (bị động của give sb sth).'},
{q:'All staff should take ------- to protect sensitive data.',o:['precautions','cautions','cares','attentions'],a:0,e:'take precautions = thực hiện biện pháp phòng ngừa.'},
{q:'The hotel is conveniently ------- near the airport.',o:['located','placed','found','set'],a:0,e:'conveniently located = ở vị trí thuận tiện.'},
{q:'Due to high -------, the concert has been moved to a larger venue.',o:['demand','request','need','requirement'],a:0,e:'high demand = nhu cầu cao.'},
{q:'The new manager quickly ------- the concerns raised by the staff.',o:['addressed','talked','spoke','told'],a:0,e:'address a concern = giải quyết mối lo ngại.'},
{q:'Prices are ------- to change without prior notice.',o:['subject','responsible','able','possible'],a:0,e:'be subject to change = có thể thay đổi (cụm cố định trong thông báo giá).'},
{q:'The company has decided to ------- its contract with the supplier for another year.',o:['extend','expand','increase','enlarge'],a:0,e:'extend a contract = gia hạn hợp đồng.'},
{q:'Please ------- that all lights are turned off before you leave.',o:['ensure','assure','insure','secure'],a:0,e:'ensure that = đảm bảo rằng. (assure + người; insure = bảo hiểm)'},
{q:'Mr. Wong will ------- the department while Ms. Lee is on leave.',o:['oversee','overlook','oversight','overcome'],a:0,e:'oversee = giám sát. overlook = bỏ sót/nhìn ra.'},
{q:'Thank you for your ------- reply to our inquiry.',o:['prompt','soon','lately','shortly'],a:0,e:'Trước danh từ cần tính từ; prompt reply = phản hồi nhanh.'},
{q:'Our sales representatives are ------- 24 hours a day to answer your questions.',o:['available','possible','capable','probable'],a:0,e:'available = sẵn sàng (phục vụ).'},
{q:'The restaurant is ------- for its excellent seafood.',o:['renowned','known as','famous to','celebrate'],a:0,e:'renowned for = nổi tiếng về.'},
{q:'The CEO will ------- a speech at the opening ceremony.',o:['deliver','say','tell','speak'],a:0,e:'deliver / give a speech.'},
{q:'Mr. Kato has ------- experience in international trade.',o:['extensive','expensive','expansive','extended'],a:0,e:'extensive experience = kinh nghiệm sâu rộng.'}
]}
];
