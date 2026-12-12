/* ==========================================================================
   VSTEP B2 PRACTICE EXAMS (Part B: Đề B2-04 & Đề B2-05)
   Hoàn thiện trọn bộ 5 đề luyện tập chuẩn VSTEP Bậc 4 (B2: 6.0–8.0)
   ========================================================================== */

(function () {
  const MORE_B2 = [
    // =========================================================================
    // ĐỀ B2-04: Nghề nghiệp, Kỹ năng Mềm & Văn hóa Công sở Hiện đại
    // =========================================================================
    {
      id: 'b2-04',
      code: 'Đề B2-04',
      level: 'B2',
      targetBand: '6.5 – 8.0 (Bậc 4)',
      title: 'Kỹ năng Mềm, Khởi nghiệp vs Tập đoàn & Văn hóa Làm việc Nhóm',
      themeVi: 'Công việc & Phát triển Nghề nghiệp',
      syllabusNotesVi: [
        'Nghe hiểu B2+: Nắm yêu cầu tuyển dụng (Part 1), phân công tiến độ dự án (Part 2) và phân tích giao tiếp công sở đa thế hệ (Part 3).',
        'Đọc hiểu B2+: Luyện nhận diện từ vựng công sở theo ngữ cảnh, câu hỏi EXCEPT và quy chiếu đại từ trong bài đọc tuyển dụng.',
        'Viết & Nói B2+: Thư ứng tuyển điều phối tình nguyện (Formal) + Luận Discussion (Tập đoàn lớn vs Startup); Nói Part 2 chọn quà hưu trí & Part 3 môi trường làm việc.'
      ],
      listening: [
        {
          partLabel: 'Part 1 • Thông báo ngắn (Câu 1–3)',
          recordings: [
            {
              id: 'b204-l1',
              title: 'Announcement 1 — Ngày hội Việc làm Mùa xuân',
              lines: [
                {
                  speaker: 'Officer',
                  en: 'Graduating seniors planning to attend next Tuesday’s Career Fair should upload their digital resumes to the Career Portal by Sunday evening. Printed resumes are still welcome for on-site booths, but only students who upload beforehand can reserve one-on-one mock interview slots with visiting HR directors.',
                  vi: 'Sinh viên năm cuối dự định tham gia Ngày hội Việc làm thứ Ba tới cần tải CV điện tử lên Cổng Việc làm trước tối Chủ nhật. Bản in giấy vẫn được chào đón tại gian hàng, nhưng chỉ sinh viên tải lên trước mới được đặt lịch phỏng vấn thử 1-1 với giám đốc nhân sự.'
                }
              ],
              questions: [
                {
                  qNum: 1,
                  stem: 'What benefit is reserved exclusively for students who upload resumes by Sunday evening?',
                  options: [
                    'Free printing of ten resume copies',
                    'Booking individual practice interviews with visiting HR directors',
                    'Early admission to the fair at 7:00 a.m.',
                    'Guaranteed summer internship placement'
                  ],
                  answer: 1,
                  explainVi: 'Chỉ sinh viên tải CV lên trước tối Chủ nhật mới đặt được lịch "one-on-one mock interview slots with visiting HR directors".'
                }
              ]
            },
            {
              id: 'b204-l2',
              title: 'Announcement 2 — Thay đổi quy trình duyệt công tác phí',
              lines: [
                {
                  speaker: 'Accountant',
                  en: 'Beginning May 1, employees submitting business-travel expense claims must attach clear mobile photos of itemized hotel and rail receipts through the finance app within five working days of returning. Handwritten summary notes without original receipts will no longer qualify for reimbursement.',
                  vi: 'Từ ngày 01/05, nhân viên làm thủ tục thanh toán công tác phí phải đính kèm ảnh chụp rõ nét hóa đơn khách sạn và vé tàu chi tiết qua ứng dụng tài chính trong vòng 5 ngày làm việc sau khi trở về. Bản kê viết tay không kèm hóa đơn gốc sẽ không còn đủ điều kiện hoàn tiền.'
                }
              ],
              questions: [
                {
                  qNum: 2,
                  stem: 'Under the new May 1 policy, how soon must staff submit travel receipts after returning?',
                  options: ['Within 24 hours', 'Within 5 working days', 'By the end of the calendar year', 'Within 30 days'],
                  answer: 1,
                  explainVi: '"within five working days of returning."'
                }
              ]
            },
            {
              id: 'b204-l3',
              title: 'Announcement 3 — Buổi đào tạo Kỹ năng Thuyết trình',
              lines: [
                {
                  speaker: 'Trainer',
                  en: 'Our quarterly workshop on Persuasive Data Presentations will run this Friday from 2:00 p.m. to 4:30 p.m. in Meeting Room 5. Participants do not need to bring laptops because interactive slide templates will be projected on the shared screen; however, please bring a two-minute summary of one current project to practice aloud.',
                  vi: 'Buổi tập huấn hằng quý về Thuyết trình Dữ liệu Thuyết phục diễn ra thứ Sáu này từ 14:00 đến 16:30 tại Phòng họp 5. Người tham dự không cần mang laptop vì mẫu slide sẽ được chiếu trên màn hình chung; tuy nhiên hãy chuẩn bị tóm tắt 2 phút về một dự án hiện tại để thực hành nói trực tiếp.'
                }
              ],
              questions: [
                {
                  qNum: 3,
                  stem: 'What should workshop participants prepare in advance?',
                  options: [
                    'A fully charged company laptop',
                    'A brief two-minute summary of a current project',
                    'Twenty printed handouts for coworkers',
                    'A financial report from last year'
                  ],
                  answer: 1,
                  explainVi: 'Không cần mang laptop, nhưng cần mang "a two-minute summary of one current project to practice aloud".'
                }
              ]
            }
          ]
        },
        {
          partLabel: 'Part 2 • Hội thoại mở rộng (Câu 4–7)',
          recordings: [
            {
              id: 'b204-l4',
              title: 'Conversation — Điều phối lại lịch bàn giao Dự án Thiết kế Ứng dụng',
              lines: [
                {
                  speaker: 'Man',
                  en: 'Hi Mai, our client in Da Nang just asked if we can demonstrate the updated booking prototype this Thursday instead of next Monday. Do you think our team can hit that earlier deadline?',
                  vi: 'Chào Mai, khách hàng ở Đà Nẵng vừa hỏi liệu nhóm mình có thể trình diễn bản mẫu đặt lịch mới vào thứ Năm tuần này thay vì thứ Hai tuần sau không. Em thấy đội mình kịp tiến độ mới không?'
                },
                {
                  speaker: 'Woman',
                  en: 'The user interface screens are ninety percent finished, so visually it looks great. My only concern is payment testing—our QA engineer is out on medical leave until Wednesday afternoon.',
                  vi: 'Các màn hình giao diện đã xong 90% nên phần hình ảnh rất ổn. Điều em lo duy nhất là khâu kiểm thử thanh toán—kỹ sư kiểm thử của mình đang nghỉ ốm tới chiều thứ Tư.'
                },
                {
                  speaker: 'Man',
                  en: 'Understood. We definitely shouldn’t show an untested payment screen that could crash live. Could we present the full search-and-booking walkthrough on Thursday using sample data, then deliver the verified payment checkout module on Monday as originally planned?',
                  vi: 'Anh hiểu rồi. Chắc chắn ta không nên trình diễn màn hình thanh toán chưa kiểm thử kẻo lỗi ngay lúc họp. Mình có thể trình diễn trọn luồng tìm kiếm & đặt lịch bằng dữ liệu mẫu vào thứ Năm, rồi bàn giao phần thanh toán đã kiểm định vào thứ Hai đúng hẹn cũ không?'
                },
                {
                  speaker: 'Woman',
                  en: 'That’s a much safer compromise! It shows responsiveness without risking bugs. I’ll update the slide deck today so the demo scope is crystal clear to the client.',
                  vi: 'Phương án dung hòa đó an toàn hơn nhiều! Vừa thể hiện sự nhanh nhạy vừa không mạo hiểm lỗi kỹ thuật. Hôm nay em sẽ cập nhật slide để phạm vi bản demo thật rõ ràng với khách hàng.'
                }
              ],
              questions: [
                {
                  qNum: 4,
                  stem: 'What did the client in Da Nang request?',
                  options: [
                    'Adding three new booking languages',
                    'Moving the prototype demonstration up from Monday to Thursday',
                    'Reducing the total project budget by ten percent',
                    'Hosting the meeting in person instead of online'
                  ],
                  answer: 1,
                  explainVi: 'Khách hàng đề nghị dời buổi demo sớm hơn: từ thứ Hai tuần sau lên thứ Năm tuần này.'
                },
                {
                  qNum: 5,
                  stem: 'Why is Mai hesitant about demonstrating the complete system on Thursday?',
                  options: [
                    'The visual design screens are barely half finished',
                    'The testing engineer responsible for payment checks is on medical leave until Wednesday afternoon',
                    'The client has not signed the confidentiality contract',
                    'The office internet is scheduled for repair on Thursday'
                  ],
                  answer: 1,
                  explainVi: 'Kỹ sư QA phụ trách kiểm thử thanh toán đang nghỉ ốm đến chiều thứ Tư.'
                },
                {
                  qNum: 6,
                  stem: 'What phased delivery plan do the speakers agree on?',
                  options: [
                    'Refusing Thursday’s meeting completely',
                    'Showing the search-and-booking flow on Thursday with sample data, and finalizing payments on Monday',
                    'Hiring an outside agency to test payments overnight',
                    'Removing the payment feature from the final app'
                  ],
                  answer: 1,
                  explainVi: 'Demo luồng tìm kiếm và đặt lịch vào thứ Năm bằng dữ liệu mẫu; giao module thanh toán đã kiểm định vào thứ Hai.'
                },
                {
                  qNum: 7,
                  stem: 'What will Mai do today?',
                  options: [
                    'Fly to Da Nang to meet the client',
                    'Revise the presentation slides to clarify Thursday’s demo scope',
                    'Write payment test scripts herself',
                    'Cancel Monday’s follow-up call'
                  ],
                  answer: 1,
                  explainVi: '"I’ll update the slide deck today so the demo scope is crystal clear to the client."'
                }
              ]
            }
          ]
        },
        {
          partLabel: 'Part 3 • Bài nói kỹ năng công sở (Câu 8–12)',
          recordings: [
            {
              id: 'b204-l5',
              title: 'Talk — Giao tiếp Đa thế hệ tại Nơi làm việc Hiện đại',
              lines: [
                {
                  speaker: 'Consultant',
                  en: 'For the first time in modern history, many organizations employ four distinct age groups under one roof—from veteran directors nearing retirement to recent university graduates entering their first role. While media articles love dramatizing "generation wars," workplace studies show that most friction actually stems from unspoken communication preferences rather than conflicting values.',
                  vi: 'Lần đầu tiên trong lịch sử hiện đại, nhiều tổ chức có tới 4 nhóm tuổi khác nhau làm việc chung một mái nhà—từ giám đốc kỳ cựu sắp nghỉ hưu đến sinh viên mới ra trường. Dù báo chí hay thổi phồng "xung đột thế hệ", nghiên cứu công sở cho thấy hầu hết va chạm thực ra bắt nguồn từ thói quen giao tiếp chưa nói rõ chứ không phải mâu thuẫn giá trị.'
                },
                {
                  speaker: 'Consultant',
                  en: 'For example, senior managers often view a quick phone call or structured email as respectful and decisive, whereas younger staff frequently prefer concise instant chat messages to resolve minor questions swiftly. When neither side clarifies channel norms, an older lead may read a brief chat reply as abrupt, while a junior analyst may perceive an unscheduled phone call as urgent panic.',
                  vi: 'Ví dụ, quản lý lớn tuổi thường xem cuộc gọi nhanh hay email chỉn chu là tôn trọng và dứt khoát, trong khi nhân sự trẻ ưa tin nhắn nhanh gọn để giải quyết việc nhỏ. Khi hai bên không thống nhất quy ước kênh giao tiếp, cấp trên có thể thấy tin nhắn ngắn hơi cộc lốc, còn nhân viên trẻ lại tưởng cuộc gọi bất ngờ là chuyện khẩn cấp.'
                },
                {
                  speaker: 'Consultant',
                  en: 'The simplest antidote is writing a one-page "Team Communication Charter" during onboarding—agreeing which channel fits emergencies, routine updates, and complex feedback—alongside reverse mentoring, where juniors share digital workflow tips while seniors pass on client diplomacy and institutional wisdom.',
                  vi: 'Liều thuốc đơn giản nhất là soạn một "Quy ước Giao tiếp Nhóm" dài 1 trang ngay lúc hội nhập—thống nhất kênh nào dùng cho việc khẩn, cập nhật thường ngày và góp ý sâu—kết hợp cố vấn ngược, nơi người trẻ chia sẻ mẹo công cụ số còn người đi trước truyền đạt nghệ thuật ứng xử khách hàng và kinh nghiệm tổ chức.'
                }
              ],
              questions: [
                {
                  qNum: 8,
                  stem: 'According to workplace studies cited by the consultant, what causes most intergenerational friction?',
                  options: [
                    'Completely incompatible work ethics between older and younger staff',
                    'Unstated differences in preferred communication channels and styles',
                    'Unequal annual vacation days across age groups',
                    'Competition over corner office desks'
                  ],
                  answer: 1,
                  explainVi: 'Nguyên nhân chính là "unspoken communication preferences rather than conflicting values" (sự khác biệt thói quen kênh giao tiếp chưa thống nhất).'
                },
                {
                  qNum: 9,
                  stem: 'How might a junior employee misinterpret an unexpected phone call from a senior manager?',
                  options: [
                    'As a casual invitation to lunch',
                    'As a sign of an urgent emergency or serious mistake',
                    'As proof that company chat software is broken',
                    'As a polite routine check-in'
                  ],
                  answer: 1,
                  explainVi: '"a junior analyst may perceive an unscheduled phone call as urgent panic."'
                },
                {
                  qNum: 10,
                  stem: 'What does a "Team Communication Charter" specify?',
                  options: [
                    'Strict dress codes for client presentations',
                    'Which communication tool should be used for urgent, routine, or complex messages',
                    'Salary raises linked to years of seniority',
                    'Rules banning instant messaging apps in offices'
                  ],
                  answer: 1,
                  explainVi: 'Quy ước 1 trang thống nhất kênh nào cho việc khẩn cấp, cập nhật thường quy và góp ý chuyên sâu.'
                },
                {
                  qNum: 11,
                  stem: 'What is "reverse mentoring" as described in the talk?',
                  options: [
                    'Younger staff sharing digital tools with seniors while learning judgment and diplomacy from them',
                    'Retirees returning part-time to clean office databases',
                    'Managers grading each other anonymously every quarter',
                    'New hires teaching university professors how to lecture'
                  ],
                  answer: 0,
                  explainVi: 'Cố vấn hai chiều: nhân sự trẻ chia sẻ mẹo công nghệ số, còn nhân sự kỳ cựu truyền đạt bản lĩnh ứng xử khách hàng và kinh nghiệm tổ chức.'
                },
                {
                  qNum: 12,
                  stem: 'What is the speaker’s overall view of multi-generational workplaces?',
                  options: [
                    'They are impossible to manage harmoniously',
                    'Differences can be turned into mutual strengths through clear norms and shared learning',
                    'Companies should separate departments strictly by age',
                    'Email should replace all instant chat platforms'
                  ],
                  answer: 1,
                  explainVi: 'Thái độ tích cực, xây dựng: biến khác biệt thành bổ trợ lẫn nhau qua quy ước rõ ràng và cố vấn hai chiều.'
                }
              ]
            }
          ]
        }
      ],
      reading: {
        title: 'Beyond Technical Credentials: Why Soft Skills Anchor Modern Careers',
        topicVi: 'Thị trường Lao động & Năng lực Cốt lõi',
        wordCount: 465,
        passageHtml: `
          <p><span class="para-tag">[1]</span> For generations, career advice followed a predictable script: secure top grades in a technical specialty—whether accounting, software engineering, or clinical pharmacy—and employers would handle the rest. <mark class="ev-mark" data-ev="b204r1">While domain competence remains the essential entry ticket, global hiring surveys increasingly reveal that durable soft skills—clear communication, emotional regulation, and collaborative problem-solving—often determine who advances after the first year.</mark></p>

          <p><span class="para-tag">[2]</span> One major force behind this shift is automation. <mark class="ev-mark" data-ev="b204r2">Routine calculations, template coding, and document translation are now executed in seconds by software algorithms, raising the economic premium on distinctly human capabilities that resist mechanization.</mark> An engineer who can explain complex trade-offs plainly to non-technical clients, or a nurse who calms an anxious family during a crisis, creates value that automated dashboards cannot <mark class="ev-mark" data-ev="b204r3">replicate</mark>.</p>

          <p><span class="para-tag">[3]</span> Calling these abilities "soft" is actually misleading, because mastering <mark class="ev-mark" data-ev="b204r4">them</mark> is often harder than memorizing technical formulas. <mark class="ev-mark" data-ev="b204r5">Active listening, for example, demands suspending the urge to interrupt while accurately summarizing a colleague’s concern before proposing a counter-solution.</mark> Similarly, constructive disagreement requires critiquing a flawed spreadsheet or workflow without triggering personal defensiveness—a skill that directly accelerates project turnaround across cross-functional teams.</p>

          <p><span class="para-tag">[4]</span> <mark class="ev-mark" data-ev="b204r6">Employers also note a common misconception among university graduates: assuming soft skills are innate personality traits—that extroverts are naturally charismatic while introverts struggle to lead.</mark> <mark class="ev-mark" data-ev="b204r7">Organizational research contradicts that stereotype; many highly effective team leads are thoughtful introverts who prepare structured meeting agendas, ask probing questions, and give quieter members room to contribute.</mark> Soft skills are learnable habits refined through deliberate practice and honest peer feedback, rather than fixed gifts at birth.</p>

          <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="b204r8">Forward-looking universities are responding by embedding oral case defenses, interdisciplinary team projects, and structured reflection journals directly into technical majors—rather than isolating communication inside a single first-year elective.</mark> <mark class="ev-mark" data-ev="b204r9">Graduates who pair solid analytical mastery with empathy, clarity, and adaptability do not merely land their first job; <mark class="ev-mark" data-ev="b204r10">they build careers resilient enough to thrive across decades of technological change.</mark></mark></p>
        `,
        questions: [
          {
            id: 'b204r1', qNum: 1, type: 'Main Idea',
            stem: 'What is the central message of paragraph 1?',
            options: [
              'Technical degrees are no longer needed for engineering or healthcare jobs',
              'Technical mastery opens the door, but soft skills increasingly drive long-term career advancement',
              'Employers value academic grades above all workplace habits',
              'First-year employees rarely need collaborative skills'
            ],
            answer: 1, evidenceId: 'b204r1',
            explainVi: 'Năng lực chuyên môn là "tấm vé vào cửa thiết yếu", còn kỹ năng mềm quyết định ai thăng tiến bền vững sau năm đầu tiên.'
          },
          {
            id: 'b204r2', qNum: 2, type: 'Detail',
            stem: 'Why has automation increased the value of interpersonal capabilities?',
            options: [
              'Software handles routine technical tasks, making uniquely human judgment and communication scarcer and more valuable',
              'Algorithms require human programmers to work in complete silence',
              'Automated systems have replaced all hospital nurses and engineers',
              'Technical universities have stopped teaching software coding'
            ],
            answer: 0, evidenceId: 'b204r2',
            explainVi: 'Phần mềm đã đảm nhận tính toán/mã hóa lặp lại trong vài giây, làm tăng giá trị kinh tế của các năng lực con người khó cơ giới hóa.'
          },
          {
            id: 'b204r3', qNum: 3, type: 'Vocab',
            stem: 'The word "replicate" in paragraph 2 is closest in meaning to ______.',
            options: ['duplicate', 'criticize', 'postpone', 'simplify'],
            answer: 0, evidenceId: 'b204r3',
            explainVi: '"Replicate" = sao chép, tái tạo lại y hệt = "duplicate".'
          },
          {
            id: 'b204r4', qNum: 4, type: 'Reference',
            stem: 'The word "them" in paragraph 3 refers to ______.',
            options: ['technical formulas', 'soft skills (these abilities)', 'flawed spreadsheets', 'project turnarounds'],
            answer: 1, evidenceId: 'b204r4',
            explainVi: '"Calling these abilities \'soft\' is actually misleading, because mastering them..." — "them" quy chiếu về các kỹ năng mềm.'
          },
          {
            id: 'b204r5', qNum: 5, type: 'Detail',
            stem: 'According to paragraph 3, what does effective active listening involve?',
            options: [
              'Immediately offering advice before a coworker finishes speaking',
              'Refraining from interrupting and accurately restating the colleague’s concern first',
              'Taking verbatim notes during every five-minute chat',
              'Avoiding all disagreements inside project meetings'
            ],
            answer: 1, evidenceId: 'b204r5',
            explainVi: 'Lắng nghe chủ động đòi hỏi kiềm chế ngắt lời và tóm tắt chính xác mối quan ngại của đồng nghiệp trước khi đề xuất giải pháp.'
          },
          {
            id: 'b204r6', qNum: 6, type: 'Detail',
            stem: 'What misconception among graduates is highlighted in paragraph 4?',
            options: [
              'Believing that salaries depend solely on overtime hours',
              'Assuming that soft skills are fixed personality traits people are simply born with',
              'Thinking that introverts prefer working in sales teams',
              'Expecting universities to guarantee job offers'
            ],
            answer: 1, evidenceId: 'b204r6',
            explainVi: 'Ngộ nhận phổ biến: cho rằng kỹ năng mềm là tính cách bẩm sinh (hướng ngoại mặc định giỏi lãnh đạo, hướng nội thì không).'
          },
          {
            id: 'b204r7', qNum: 7, type: 'Inference',
            stem: 'What can be inferred from paragraph 4 about introverted professionals?',
            options: [
              'They can become outstanding leaders through preparation, thoughtful questions, and inclusive facilitation',
              'They must force themselves to behave like loud extroverts to get promoted',
              'They generally refuse honest feedback from colleagues',
              'They perform better only when working completely alone'
            ],
            answer: 0, evidenceId: 'b204r7',
            explainVi: 'Nhiều trưởng nhóm rất hiệu quả là người hướng nội sâu sắc nhờ chuẩn bị chương trình họp rõ ràng, đặt câu hỏi sắc và lắng nghe thành viên trầm tính.'
          },
          {
            id: 'b204r8', qNum: 8, type: 'EXCEPT',
            stem: 'According to paragraph 5, progressive universities integrate all of the following into technical majors EXCEPT ______.',
            options: [
              'oral defenses of case studies',
              'interdisciplinary group projects',
              'structured reflection journals',
              'confining communication training strictly to one isolated first-year elective'
            ],
            answer: 3, evidenceId: 'b204r8',
            explainVi: 'Đoạn [5] viết rõ "rather than isolating communication inside a single first-year elective" → D là ngoại lệ.'
          },
          {
            id: 'b204r9', qNum: 9, type: 'Purpose',
            stem: 'Why does the author mention "a nurse who calms an anxious family" in paragraph 2?',
            options: [
              'To prove that healthcare pays higher salaries than software engineering',
              'To provide a concrete example of human empathy that machines cannot replace',
              'To criticize hospital automated monitoring dashboards',
              'To encourage engineering students to switch to nursing'
            ],
            answer: 1, evidenceId: 'b204r2',
            explainVi: 'Ví dụ điều dưỡng trấn an gia đình bệnh nhân minh họa sống động cho năng lực thấu cảm mà máy móc không thể sao chép.'
          },
          {
            id: 'b204r10', qNum: 10, type: 'Main Idea',
            stem: 'Which outcome does the concluding sentence promise for graduates who combine technical and soft skills?',
            options: [
              'Never having to learn new software after graduation',
              'Long-term career adaptability across ongoing technological shifts',
              'Automatic executive promotion within six months',
              'Shorter daily office hours than their peers'
            ],
            answer: 1, evidenceId: 'b204r10',
            explainVi: 'Kết hợp chuyên môn vững với thấu cảm, rõ ràng và thích ứng giúp xây dựng sự nghiệp bền bỉ qua nhiều thập kỷ biến đổi công nghệ.'
          }
        ]
      },
      writing: {
        task1: {
          register: 'Thư ứng tuyển trang trọng (Formal Application Email • ≥120 từ • 1/3 điểm)',
          title: 'Ứng tuyển vị trí Điều phối viên Tình nguyện Hội nghị Sinh viên Đông Nam Á',
          promptEn: `Your university is hosting the Southeast Asian Youth Sustainability Forum next month and is recruiting bilingual student Volunteer Coordinators to welcome overseas delegations and manage seminar rooms.

Write an application email to the Forum Director, Ms. Clara Tan. In your email, you should:
• state which position you are applying for and why the forum interests you;
• highlight relevant language, teamwork, or event-organization experience you have;
• confirm your availability during the three-day forum and offer to attend an interview.`,
          outlineVi: [
            'Mở thư: Chào Ms. Tan, nêu rõ vị trí ứng tuyển (Volunteer Coordinator) và niềm quan tâm tới chủ đề phát triển bền vững Đông Nam Á.',
            'Thân thư 1: Nêu năng lực nổi bật (tiếng Anh B2 giao tiếp tự tin, từng tổ chức ngày hội đón tân sinh viên & điều phối CLB Tiếng Anh 80 thành viên).',
            'Thân thư 2: Xác nhận rảnh trọn vẹn 3 ngày diễn ra diễn đàn (và buổi tập huấn trước sự kiện), bày tỏ sẵn sàng phỏng vấn.',
            'Kết thư: Cảm ơn sự xem xét + Yours sincerely.'
          ],
          phrases: [
            'I am writing to apply for the role of Volunteer Coordinator at...',
            'Having actively organized student events over the past two years,...',
            'In addition to strong B2-level spoken English, I bring...',
            'I am fully available throughout all three days of the forum...',
            'I would welcome the opportunity to discuss my suitability at an interview.'
          ],
          modelEn: `Dear Ms. Tan,

I am writing to apply for the position of Volunteer Coordinator for next month’s Southeast Asian Youth Sustainability Forum. As a third-year Environmental Economics student deeply passionate about green urban initiatives, I would be honored to help welcome international delegates to our campus.

Over the past two years, I have developed strong organizational and communication skills as Vice-President of our University English Club, where I coordinated weekly seminars for eighty students and assisted visiting lecturers from Malaysia and Singapore. Through these roles, I learned how to stay calm under tight schedules, troubleshoot audio equipment swiftly, and guide multicultural teams smoothly.

I have already checked my academic timetable and can confirm complete availability for both the pre-event orientation and all three days of the forum. I have attached my resume for your review and would gladly attend an interview at any time convenient for your committee.

Thank you very much for considering my application.

Yours sincerely,
An Tran`,
          rubricVi: 'Đạt chuẩn B2+ (7.5–8.0): Cấu trúc thư ứng tuyển chuẩn mực quốc tế, bằng chứng kinh nghiệm cụ thể thay vì tự khen chung chung, ~175 từ.'
        },
        task2: {
          essayType: 'Thảo luận 2 chiều (Discussion Essay • ≥250 từ • 2/3 điểm)',
          title: 'Khởi đầu sự nghiệp: Tập đoàn Đa quốc gia Lớn hay Doanh nghiệp Khởi nghiệp (Startup)?',
          promptEn: `Some career advisors believe recent university graduates should begin their careers at large, established corporations for structured training and stability. Others argue that joining small startup companies offers faster learning and broader responsibility.

Discuss both views and give your own opinion. Write at least 250 words.`,
          outlineVi: [
            'Mở bài: Nêu hai lựa chọn khởi nghiệp phổ biến của sinh viên mới ra trường + Quan điểm cá nhân (cả hai đều có giá trị riêng, nhưng bắt đầu 1–2 năm đầu tại môi trường có quy trình chuẩn giúp dựng nền tảng vững chắc trước khi thử sức môi trường linh hoạt).',
            'Thân bài 1 — Lợi thế của Tập đoàn lớn: Quy trình đào tạo bài bản, hệ thống cố vấn kỳ cựu, phúc lợi ổn định và thương hiệu uy tín giúp CV sáng giá.',
            'Thân bài 2 — Lợi thế của Startup + Quan điểm cá nhân: Tiếp xúc trực tiếp ban sáng lập, kiêm nhiệm nhiều mảng giúp trưởng thành tốc độ và rèn tư duy giải quyết vấn đề toàn diện; tuy nhiên rủi ro thiếu người kèm cặp và áp lực cao → Kết luận chọn môi trường phù hợp tính cách, ưu tiên nơi có người hướng dẫn thực chất.',
            'Kết bài: Khẳng định quy mô doanh nghiệp ít quan trọng hơn chất lượng đào tạo và sự chủ động học hỏi của chính ứng viên.'
          ],
          phrases: [
            'Choosing a first employer is a pivotal milestone for fresh university graduates.',
            'Proponents of established corporations emphasize structured mentorship and stability.',
            'Conversely, advocates of startups highlight rapid hands-on growth...',
            'In my view, while startups cultivate impressive agility, beginners gain lasting foundations when...',
            'Ultimately, both pathways offer distinct merits depending on a graduate’s career goals.'
          ],
          modelEn: `Securing a first full-time position is a decisive milestone for recent university graduates. While some career advisors recommend joining large, established corporations for structured guidance, others insist that small startups provide faster professional growth. This essay will examine both pathways before explaining my own perspective.

On the one hand, established corporations offer clear structural advantages for newcomers. Large firms typically invest heavily in formal onboarding programs, standardized workflows, and experienced mentors who teach industry best practices step by step. Financial stability, transparent promotion ladders, and a recognizable company name on a resume also give graduates long-term security and mobility across the job market. The main limitation, however, is narrow specialization: junior staff may spend years managing one small component of a massive project without seeing how the overall business operates.

On the other hand, small startup companies provide unmatched hands-on exposure. Because teams are lean, a recent graduate might interact directly with founders, pitch ideas to clients, and coordinate across marketing and product design within their first six months. This intense responsibility accelerates adaptability, confidence, and entrepreneurial problem-solving. Nevertheless, startups carry higher risks of budget instability, heavy overtime, and limited formal mentoring when founders are overwhelmed.

In my opinion, starting at a well-structured medium or large organization for the first two years is slightly wiser for most graduates. Absorbing professional standards and strong teamwork habits early creates a solid foundation, after which young professionals can join or launch a startup with far higher effectiveness. Ultimately, whichever path graduates choose, active curiosity matters even more than company size.`,
          rubricVi: 'Đạt chuẩn B2+ (8.0): Phân tích công bằng cả mặt mạnh và giới hạn của 2 mô hình, nêu lập trường rõ ràng và thuyết phục ở đoạn 4, ~285 từ.'
        }
      },
      speaking: {
        part1: [
          {
            topicEn: 'Let’s talk about teamwork.',
            questions: [
              { q: 'Do you enjoy working as part of a team or independently?', sample: 'I enjoy both, depending on the task. Brainstorming fresh ideas works best in a diverse team, while detailed writing or data checking goes more smoothly when I work quietly on my own.' },
              { q: 'What quality makes someone a great teammate?', sample: 'Reliability and open communication top my list—meeting agreed deadlines and speaking up early whenever a problem arises keeps the whole team stress-free.' },
              { q: 'Have you ever disagreed with a teammate, and how did you handle it?', sample: 'Yes, during a university survey project we disagreed on questionnaire length. We tested both versions with five friends and let the pilot feedback decide objectively.' }
            ]
          },
          {
            topicEn: 'Now, let’s talk about ideal jobs.',
            questions: [
              { q: 'What matters more to you in a job: a high salary or a supportive team culture?', sample: 'Once a salary comfortably covers living expenses, a respectful, supportive team matters far more because we spend nearly a third of our weekday lives with our colleagues.' },
              { q: 'Would you like to work abroad for a few years in the future?', sample: 'I would love to spend one or two years working or researching overseas to learn international standards, and then bring that experience back home to Vietnam.' },
              { q: 'Which profession do you admire most besides your own?', sample: 'I deeply admire rural schoolteachers who dedicate years to inspiring children in remote mountain communities despite modest resources.' }
            ]
          }
        ],
        part2: {
          situationEn: 'A respected senior colleague who mentored many staff in your office for twenty years is retiring next Friday. Your department is choosing a retirement celebration plan:',
          options: [
            { label: 'Option A', text: 'Hosting a warm evening dinner at a cozy local restaurant with a tribute video from coworkers' },
            { label: 'Option B', text: 'Simply transferring cash into his bank account as a retirement gift' },
            { label: 'Option C', text: 'Throwing a loud karaoke party at a downtown nightclub' }
          ],
          frameworkVi: [
            'Chọn Option A (Bữa tối ấm cúng tại nhà hàng địa phương kèm video tri ân từ đồng nghiệp nhiều thế hệ).',
            '2 ưu điểm: Trân trọng tình cảm 20 năm cống hiến bằng không gian vừa lịch sự vừa gần gũi để mọi người chia sẻ kỷ niệm; video lưu giữ lâu dài cho gia đình chú/bác xem lại.',
            'Phản biện B & C: Chuyển khoản tiền mặt quá lạnh lùng, nặng tính giao dịch; tiệc karaoke ồn ào ở câu lạc bộ đêm không phù hợp lứa tuổi nghỉ hưu và khó trò chuyện tâm tình.'
          ],
          modelSpeech: `To honor a senior colleague who has mentored our team wholeheartedly for twenty years, Option A—hosting a warm dinner at a cozy local restaurant with a tribute video—is unmistakably the most fitting celebration.

First, a cozy restaurant dinner creates a respectful, unhurried atmosphere where both current staff and former mentees can share heartfelt stories face to face. Second, compiling a short video of thank-you messages gives him a priceless emotional keepsake to share with his family during retirement.

By comparison, simply wiring cash to his bank account feels cold and impersonal—more like an accounting bonus than a genuine farewell to a beloved mentor. Meanwhile, a loud downtown karaoke nightclub would overwhelm a retiring senior colleague and make meaningful conversation impossible.

In short, an intimate tribute dinner strikes the ideal note of gratitude and respect.`
        },
        part3: {
          centralTopic: 'A positive workplace culture boosts both productivity and retention',
          nodes: {
            top: 'Transparent, fair leadership',
            left: 'Recognition & growth paths',
            right: 'Healthy work-life balance',
            ownIdea: '[Your own idea] → Psychological safety to share ideas'
          },
          modelSpeech: `Salary attracts talented applicants, yet it is a positive workplace culture that truly sustains high productivity and keeps skilled staff loyal over the long run.

First, transparent and fair leadership builds institutional trust. When managers explain goals honestly and apply evaluation criteria consistently, employees focus on excellence rather than office politics. Second, regular recognition and clear learning pathways motivate staff to upgrade their skills instead of feeling stuck in routine roles. Third, respecting work-life balance—avoiding unnecessary weekend emails and unrealistic overtime—prevents exhaustion and keeps creativity sharp.

Adding my own perspective, psychological safety is equally crucial. When junior members feel safe asking questions or proposing bold ideas without fear of ridicule, organizations catch errors early and innovate far faster.

In conclusion, investing in trust, growth, balance, and open dialogue creates a thriving workplace where both employees and businesses succeed together.`,
          followUps: [
            { q: 'Can small companies with tight budgets still build a great workplace culture?', sample: 'Absolutely. Respectful communication, flexible hours, genuine praise, and fair workload distribution cost zero extra budget yet transform daily morale.' },
            { q: 'How does remote work affect maintaining company culture?', sample: 'It requires more intentional effort—like clear written norms, regular video check-ins, and periodic in-person team gatherings—so remote staff never feel invisible.' },
            { q: 'Whose responsibility is it to improve a toxic office culture—leaders or employees?', sample: 'Senior leaders hold primary accountability because they set policies and reward behaviors, though everyday kindness and professionalism among peers reinforce that tone.' }
          ]
        }
      }
    },

    // =========================================================================
    // ĐỀ B2-05: Thương mại Điện tử, Truyền thông Số & Đời sống Gia đình
    // =========================================================================
    {
      id: 'b2-05',
      code: 'Đề B2-05',
      level: 'B2',
      targetBand: '7.0 – 8.0 (Bậc 4 cao)',
      title: 'Thương mại Điện tử, Mạng Xã hội & Tiêu dùng Thông minh',
      themeVi: 'Công nghệ Số & Xã hội Hiện đại',
      syllabusNotesVi: [
        'Nghe hiểu B2+: Bắt chi tiết điều kiện đổi trả/bảo hành (Part 1), tư vấn kỹ năng an toàn số (Part 2) và cơ chế tâm lý mua sắm trực tuyến (Part 3).',
        'Đọc hiểu B2+: Đủ cả chèn câu [A][B][C][D], câu hỏi suy luận & từ vựng thương mại điện tử, bước đệm hoàn hảo từ B2 cao lên C1.',
        'Viết & Nói B2+: Thư khiếu nại bán trang trọng về đơn hàng + Luận Opinion về giới hạn mạng xã hội cho thanh thiếu niên; Nói Part 3 về Mua sắm trực tuyến.'
      ],
      listening: [
        {
          partLabel: 'Part 1 • Thông báo ngắn (Câu 1–3)',
          recordings: [
            {
              id: 'b205-l1',
              title: 'Announcement 1 — Chính sách đổi trả thiết bị điện tử',
              lines: [
                {
                  speaker: 'Representative',
                  en: 'Thank you for calling TechMart Customer Care. Unopened electronics purchased online may be returned for a full cash refund within fourteen days of delivery. Opened headphones or laptops with a factory defect qualify for a free direct replacement within thirty days, provided the original serial-number box is included.',
                  vi: 'Cảm ơn quý khách đã gọi Chăm sóc Khách hàng TechMart. Thiết bị điện tử chưa mở hộp mua trực tuyến có thể trả hoàn tiền 100% trong vòng 14 ngày kể từ khi giao. Tai nghe hoặc laptop đã mở hộp gặp lỗi nhà sản xuất được đổi mới miễn phí trong 30 ngày, với điều kiện còn vỏ hộp gốc có số sê-ri.'
                }
              ],
              questions: [
                {
                  qNum: 1,
                  stem: 'What is required to receive a free replacement for a defective opened laptop?',
                  options: [
                    'Returning it within exactly forty-eight hours',
                    'Including the original box displaying the serial number',
                    'Paying a ten-percent inspection fee',
                    'Submitting a repair quote from an outside shop'
                  ],
                  answer: 1,
                  explainVi: '"provided the original serial-number box is included."'
                }
              ]
            },
            {
              id: 'b205-l2',
              title: 'Announcement 2 — Lớp hướng dẫn An toàn Số cho Người cao tuổi',
              lines: [
                {
                  speaker: 'Librarian',
                  en: 'Registration is now open for our free "Safe Smartphone Basics" course for adults over fifty-five, held every Saturday morning in October. Participants will practice spotting fake delivery text messages, activating two-factor banking alerts, and organizing family photo albums. Seating is limited to twenty attendees per class, so register at the front desk by Thursday.',
                  vi: 'Lớp học miễn phí "Kỹ năng Điện thoại An toàn" cho người trên 55 tuổi đã mở đăng ký, học vào các sáng thứ Bảy tháng Mười. Học viên sẽ thực hành nhận diện tin nhắn giao hàng giả mạo, bật cảnh báo ngân hàng 2 lớp và sắp xếp album ảnh gia đình. Lớp giới hạn 20 chỗ, hãy đăng ký tại quầy lễ tân trước thứ Năm.'
                }
              ],
              questions: [
                {
                  qNum: 2,
                  stem: 'Who is the "Safe Smartphone Basics" course designed for?',
                  options: [
                    'High school computer science clubs',
                    'Adults aged fifty-five and older',
                    'Online retail delivery drivers',
                    'Professional mobile app developers'
                  ],
                  answer: 1,
                  explainVi: '"for adults over fifty-five".'
                }
              ]
            },
            {
              id: 'b205-l3',
              title: 'Announcement 3 — Thông báo nâng cấp cổng thanh toán học phí',
              lines: [
                {
                  speaker: 'Officer',
                  en: 'Parents and students are advised that the university’s QR tuition payment gateway will be offline this Sunday from midnight until 6:00 a.m. for security encryption updates. Bank-branch transfers remain unaffected, and no late-payment penalties apply to installments processed on Monday.',
                  vi: 'Phụ huynh và sinh viên lưu ý cổng thanh toán học phí QR của trường sẽ tạm ngưng Chủ nhật này từ nửa đêm đến 6:00 sáng để cập nhật mã hóa bảo mật. Chuyển khoản tại quầy ngân hàng không bị ảnh hưởng và không tính phí nộp chậm với các khoản hoàn tất vào thứ Hai.'
                }
              ],
              questions: [
                {
                  qNum: 3,
                  stem: 'When will the QR tuition payment gateway resume normal operation?',
                  options: ['Saturday at midnight', 'Sunday at 6:00 a.m.', 'Monday at noon', 'Tuesday morning'],
                  answer: 1,
                  explainVi: 'Hệ thống bảo trì từ nửa đêm đến 6:00 sáng Chủ nhật ("from midnight until 6:00 a.m.").'
                }
              ]
            }
          ]
        },
        {
          partLabel: 'Part 2 • Hội thoại mở rộng (Câu 4–7)',
          recordings: [
            {
              id: 'b205-l4',
              title: 'Conversation — Giúp cha mẹ phòng tránh lừa đảo khi mua hàng trên mạng',
              lines: [
                {
                  speaker: 'Woman',
                  en: 'Minh, my mom almost transferred two million dong yesterday after receiving a message claiming her online herbal-tea parcel was stuck at customs and needed an urgent "clearance fee" through a strange web link.',
                  vi: 'Minh ơi, hôm qua mẹ mình suýt chuyển 2 triệu đồng vì nhận tin nhắn bảo kiện trà thảo mộc đặt trên mạng bị kẹt hải quan, cần đóng gấp "phí thông quan" qua một đường link lạ.'
                },
                {
                  speaker: 'Man',
                  en: 'That scam is everywhere right now! Fraudsters count on people clicking in a hurry before checking their real shopping app. I’m glad she asked you first.',
                  vi: 'Chiêu lừa đó đang rộ khắp nơi luôn! Kẻ gian đánh vào tâm lý người dùng bấm vội trước khi kiểm tra trong ứng dụng mua hàng chính thức. May quá bác đã hỏi cậu trước.'
                },
                {
                  speaker: 'Woman',
                  en: 'I explained it to her, yet she felt embarrassed and said she’ll just stop using smartphones altogether. I don’t want her to feel scared—she loves video-calling my sister abroad.',
                  vi: 'Mình giải thích rồi mà mẹ thấy ngại quá, bảo hay thôi không dùng điện thoại thông minh nữa. Mình đâu muốn mẹ sợ công nghệ—mẹ thích gọi video cho chị gái mình ở nước ngoài lắm.'
                },
                {
                  speaker: 'Man',
                  en: 'What worked wonderfully with my dad was writing three simple golden rules on a small sticky card next to his charger: never click payment links in texts, always check order status inside the official app, and call family before sending money to any stranger. Keep the tone encouraging, not lecturing!',
                  vi: 'Cách cực hiệu quả mình áp dụng với bố là viết 3 nguyên tắc vàng ngắn gọn lên tấm thẻ nhỏ đặt cạnh chỗ sạc: không bao giờ bấm link trả tiền trong tin nhắn, luôn kiểm tra đơn trong ứng dụng chính thức, và gọi hỏi người nhà trước khi chuyển tiền cho người lạ. Giữ giọng động viên nhẹ nhàng chứ đừng lên lớp nhé!'
                }
              ],
              questions: [
                {
                  qNum: 4,
                  stem: 'How did scammers try to trick the woman’s mother?',
                  options: [
                    'By offering a fake lottery prize over the phone',
                    'By sending a link demanding an urgent customs fee for a delayed parcel',
                    'By pretending to be her daughter living abroad',
                    'By selling expired herbal tea at a local market'
                  ],
                  answer: 1,
                  explainVi: 'Tin nhắn giả báo kiện hàng bị kẹt hải quan cần bấm link lạ nộp "phí thông quan" gấp.'
                },
                {
                  qNum: 5,
                  stem: 'Why was the woman worried after explaining the scam to her mother?',
                  options: [
                    'Her mother had already lost two million dong',
                    'Her mother felt discouraged and wanted to stop using smartphones altogether',
                    'Her mother refused to believe the message was fake',
                    'Her mother deleted her banking application permanently'
                  ],
                  answer: 1,
                  explainVi: 'Mẹ cảm thấy ngại và định bỏ dùng smartphone luôn, trong khi bà rất thích gọi video cho con gái ở nước ngoài.'
                },
                {
                  qNum: 6,
                  stem: 'What practical reminder method worked well for Minh’s father?',
                  options: [
                    'Installing five paid antivirus subscriptions',
                    'Keeping a small three-rule safety card beside his phone charger',
                    'Blocking all incoming text messages permanently',
                    'Taking a six-month university cybersecurity class'
                  ],
                  answer: 1,
                  explainVi: 'Viết 3 nguyên tắc vàng ngắn gọn lên tấm thẻ nhỏ đặt cạnh chỗ sạc điện thoại.'
                },
                {
                  qNum: 7,
                  stem: 'What advice does Minh give about tone when teaching older relatives?',
                  options: [
                    'Be supportive and encouraging rather than lecturing',
                    'Test them with fake messages every week',
                    'Handle all their online purchases privately for them',
                    'Limit their video calls to weekends only'
                  ],
                  answer: 0,
                  explainVi: '"Keep the tone encouraging, not lecturing!"'
                }
              ]
            }
          ]
        },
        {
          partLabel: 'Part 3 • Bài giảng tâm lý tiêu dùng (Câu 8–12)',
          recordings: [
            {
              id: 'b205-l5',
              title: 'Lecture — Kiến trúc Kích thích Mua sắm Bốc đồng trên Sàn Thương mại Điện tử',
              lines: [
                {
                  speaker: 'Professor',
                  en: 'Have you ever opened a shopping app intending solely to buy a pack of AA batteries, only to check out twenty minutes later with a desk lamp, two ceramic mugs, and a discounted backpack? Consumer psychologists explain this pattern through "frictionless spending" combined with artificial scarcity cues.',
                  vi: 'Bạn đã bao giờ mở ứng dụng mua sắm chỉ định mua một vỉ pin tiểu, nhưng 20 phút sau lại thanh toán thêm đèn bàn, hai chiếc cốc sứ và ba lô giảm giá chưa? Các nhà tâm lý tiêu dùng lý giải hiện tượng này bằng "chi tiêu không ma sát" kết hợp tín hiệu khan hiếm giả tạo.'
                },
                {
                  speaker: 'Professor',
                  en: 'When we pay with physical banknotes, the brain registers a subtle discomfort called the "pain of paying," prompting a moment of rational reflection. One-click digital wallets and saved credit cards strip away that pause, while flashing countdown clocks—"Flash Sale ends in 04:12!"—and "Only 2 left in stock!" banners bypass analytical deliberation by triggering fear of missing out.',
                  vi: 'Khi trả bằng tiền giấy, não ghi nhận một chút tiếc nhẹ gọi là "nỗi đau chi tiền", tạo khoảng dừng để cân nhắc lý trí. Ví điện tử 1 chạm và thẻ lưu sẵn xóa bỏ khoảng dừng đó, trong khi đồng hồ đếm ngược chớp nháy—"Flash Sale kết thúc sau 04:12!"—và thông báo "Chỉ còn 2 sản phẩm!" vượt qua lý trí bằng nỗi sợ bỏ lỡ (FOMO).'
                },
                {
                  speaker: 'Professor',
                  en: 'Fortunately, countering impulse traps requires one remarkably simple habit: the "48-hour cart rule." Whenever a non-essential item catches your eye during a midnight livestream, add it to your cart and close the app for two days. Studies show that over sixty percent of impulsive urges evaporate completely once the countdown timer stops flashing.',
                  vi: 'May mắn là hóa giải bẫy mua bốc đồng chỉ cần một thói quen cực kỳ đơn giản: "quy tắc giỏ hàng 48 giờ". Mỗi khi món đồ không thiết yếu lọt vào mắt bạn trong phiên livestream nửa đêm, hãy thêm vào giỏ rồi đóng ứng dụng 2 ngày. Nghiên cứu cho thấy hơn 60% cơn hứng mua bốc đồng tan biến hoàn toàn khi đồng hồ đếm ngược ngừng nháy.'
                }
              ],
              questions: [
                {
                  qNum: 8,
                  stem: 'What is the "pain of paying" mentioned in the lecture?',
                  options: [
                    'High shipping fees charged on bulky parcels',
                    'A mild psychological hesitation felt when handing over physical cash',
                    'Eye strain caused by late-night smartphone browsing',
                    'Bank penalties for exceeding monthly credit limits'
                  ],
                  answer: 1,
                  explainVi: 'Cảm giác tiếc nhẹ khi cầm tiền mặt trả giúp não có khoảng dừng suy xét lý trí.'
                },
                {
                  qNum: 9,
                  stem: 'How do countdown timers and "Only 2 left" banners influence shoppers?',
                  options: [
                    'They encourage buyers to compare product specifications patiently',
                    'They rush decisions by triggering fear of missing out',
                    'They notify customers when factory warranties expire',
                    'They guarantee the lowest annual retail price'
                  ],
                  answer: 1,
                  explainVi: 'Chúng vượt qua bước cân nhắc lý trí bằng cách kích hoạt nỗi sợ bỏ lỡ ("triggering fear of missing out").'
                },
                {
                  qNum: 10,
                  stem: 'What does the "48-hour cart rule" advise shoppers to do?',
                  options: [
                    'Check out within forty-eight minutes to secure flash vouchers',
                    'Leave non-essential items in the shopping cart for two days before deciding',
                    'Delete shopping apps completely for forty-eight weeks',
                    'Buy items only from physical neighborhood stores'
                  ],
                  answer: 1,
                  explainVi: 'Để món đồ không thiết yếu nằm yên trong giỏ hàng 2 ngày trước khi quyết định có mua thật hay không.'
                },
                {
                  qNum: 11,
                  stem: 'According to studies cited in the lecture, what happens to most impulsive buying urges after 48 hours?',
                  options: [
                    'Over sixty percent of them disappear completely',
                    'Shoppers end up spending twice as much',
                    'The items always double in price',
                    'Half of users forget their app passwords'
                  ],
                  answer: 0,
                  explainVi: '"over sixty percent of impulsive urges evaporate completely once the countdown timer stops flashing."'
                },
                {
                  qNum: 12,
                  stem: 'What is the primary purpose of this lecture?',
                  options: [
                    'To train e-commerce companies how to raise midnight sales',
                    'To explain psychological triggers behind online impulse buying and offer a practical defense',
                    'To argue that digital wallets should be outlawed nationwide',
                    'To compare battery prices across three online marketplaces'
                  ],
                  answer: 1,
                  explainVi: 'Bài giảng giải thích cơ chế tâm lý đứng sau mua sắm bốc đồng và đưa ra biện pháp phòng vệ thực tế (quy tắc 48 giờ).'
                }
              ]
            }
          ]
        }
      ],
      reading: {
        title: 'Click, Deliver, Return: The Hidden Economics of E-Commerce Convenience',
        topicVi: 'Kinh tế Số, Logistics & Tiêu dùng Bền vững',
        wordCount: 485,
        passageHtml: `
          <p><span class="para-tag">[1]</span> Within a single generation, e-commerce has rewritten everyday retail habits across both megacities and rural towns. <mark class="ev-mark" data-ev="b205r1">Consumers who once spent entire Sunday afternoons visiting three separate districts to compare prices can now filter customer reviews, order specialty books or kitchenware, and receive parcels at their doorstep within twenty-four hours.</mark> Small provincial producers—such as highland coffee roasters or ceramic artisans—likewise gained direct access to nationwide buyers without paying steep downtown mall rents.</p>

          <p><span class="para-tag">[2]</span> Yet behind the effortless tap of a "Buy Now" button lies a vast, resource-intensive logistics web. <mark class="ev-mark" data-ev="b205r2">To meet next-day delivery promises, platforms rely on fragmented last-mile shipments: a single household ordering toothpaste on Monday, a phone cable on Tuesday, and notebooks on Wednesday generates three separate cardboard cartons, layers of plastic bubble wrap, and three separate courier trips.</mark> Urban transport analysts calculate that booming parcel vans now account for a rapidly expanding share of residential street congestion and curbside double-parking.</p>

          <p><span class="para-tag">[3]</span> Even costlier—both financially and ecologically—is the hidden surge in product returns, particularly in online apparel. <span class="ins-marker">[A]</span> <mark class="ev-mark" data-ev="b205r3">Lacking fitting rooms, many shoppers practice "bracketing"—ordering the same jacket in three sizes and mailing two back under free-return guarantees.</mark> <span class="ins-marker">[B]</span> <mark class="ev-mark" data-ev="b205r4">Inspecting, steaming, repackaging, and restocking returned garments often costs retailers more than the wholesale value of inexpensive items.</mark> <span class="ins-marker">[C]</span> Consequently, a <mark class="ev-mark" data-ev="b205r5">disturbing</mark> proportion of pristine returned merchandise is quietly liquidated or diverted to landfills rather than resold. <span class="ins-marker">[D]</span></p>

          <p><span class="para-tag">[4]</span> Recognizing that unchecked waste erodes both profit margins and public trust, innovative platforms and logistics firms are redesigning delivery architecture. <mark class="ev-mark" data-ev="b205r7">Automated neighborhood parcel lockers placed at metro exits and apartment lobbies allow couriers to drop off forty packages in one single stop instead of knocking on forty separate doors, slashing delivery emissions by up to thirty percent.</mark> Meanwhile, checkout screens increasingly offer a "consolidated green shipping" option that bundles a buyer’s weekly items into one reusable tote bag or recyclable carton—rewarding patience with small loyalty discounts.</p>

          <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="b205r8">Shoppers themselves hold considerable leverage in shaping a cleaner retail future.</mark> <mark class="ev-mark" data-ev="b205r9">Checking verified size charts carefully, grouping routine household purchases into one weekly order, and selecting nearby pickup lockers require minimal extra effort while dramatically curbing packaging waste.</mark> <mark class="ev-mark" data-ev="b205r10">E-commerce convenience is undeniably here to stay, yet balancing instant gratification with smarter logistics is essential if digital retail is to remain environmentally viable.</mark></p>
        `,
        questions: [
          {
            id: 'b205r1', qNum: 1, type: 'Detail',
            stem: 'Besides saving shoppers time, who else benefited directly from the rise of e-commerce in paragraph 1?',
            options: [
              'Downtown shopping mall landlords',
              'Small regional producers who can reach nationwide buyers without high storefront rents',
              'Cardboard recycling plants in remote suburbs',
              'Traditional print newspaper advertisers'
            ],
            answer: 1, evidenceId: 'b205r1',
            explainVi: 'Các nhà sản xuất nhỏ ở tỉnh (như xưởng rang cà phê vùng cao, nghệ nhân gốm) tiếp cận trực tiếp khách hàng toàn quốc không cần thuê mặt bằng đắt đỏ.'
          },
          {
            id: 'b205r2', qNum: 2, type: 'Detail',
            stem: 'Why do next-day delivery promises often increase packaging waste and street congestion?',
            options: [
              'Couriers refuse to carry more than one box per truck',
              'Households place frequent separate small orders requiring individual boxes and trips',
              'Cardboard boxes cannot be stacked inside electric vans',
              'Customers return every toothpaste tube they buy online'
            ],
            answer: 1, evidenceId: 'b205r2',
            explainVi: 'Đặt lắt nhắt từng món rời các ngày khác nhau tạo ra nhiều thùng carton, xốp chống sốc và nhiều chuyến xe giao hàng riêng lẻ.'
          },
          {
            id: 'b205r3', qNum: 3, type: 'Detail',
            stem: 'What is "bracketing" as explained in paragraph 3?',
            options: [
              'Comparing prices across three different shopping apps',
              'Ordering multiple sizes of the same clothing item intending to return the ones that do not fit',
              'Grouping weekly groceries into a single reusable tote bag',
              'Rating delivery drivers on a five-star scale'
            ],
            answer: 1, evidenceId: 'b205r3',
            explainVi: 'Đặt cùng một chiếc áo với 3 kích cỡ khác nhau rồi gửi trả 2 chiếc nhờ chính sách đổi trả miễn phí.'
          },
          {
            id: 'b205r4', qNum: 4, type: 'Detail',
            stem: 'Why do some retailers fail to resell returned inexpensive garments?',
            options: [
              'Health laws forbid reselling any tried-on clothing',
              'The labor and logistics cost of inspecting and restocking them can exceed their wholesale value',
              'Online warehouses have no space to store seasonal jackets',
              'Shipping companies lose half of all returned parcels'
            ],
            answer: 1, evidenceId: 'b205r4',
            explainVi: 'Chi phí kiểm tra, là ủi, đóng gói lại và nhập kho đôi khi vượt quá giá vốn của món đồ giá rẻ.'
          },
          {
            id: 'b205r5', qNum: 5, type: 'Vocab',
            stem: 'The word "disturbing" in paragraph 3 is closest in meaning to ______.',
            options: ['alarming', 'profitable', 'predictable', 'entertaining'],
            answer: 0, evidenceId: 'b205r5',
            explainVi: '"Disturbing proportion" = tỷ lệ đáng báo động / đáng lo ngại = "alarming".'
          },
          {
            id: 'b205r6', qNum: 6, type: 'Insertion',
            stem: 'In which position — [A], [B], [C], or [D] — in paragraph 3 would the following sentence best fit?\n"While free returns feel effortless to the buyer, reverse logistics impose steep hidden costs on sellers."',
            options: ['[A]', '[B]', '[C]', '[D]'],
            answer: 1, evidenceId: 'b205r4',
            explainVi: 'Tại vị trí [B], câu trước vừa giới thiệu thói quen đổi trả miễn phí ("free-return guarantees"), câu chèn kết nối sang chi phí ẩn của logistics ngược ("reverse logistics impose steep hidden costs"), mở đường cho câu ngay sau [B] liệt kê các công đoạn tốn kém (Inspecting, steaming, repackaging...).'
          },
          {
            id: 'b205r7', qNum: 7, type: 'Detail',
            stem: 'How do automated neighborhood parcel lockers cut delivery emissions?',
            options: [
              'They run exclusively on rooftop wind turbines',
              'Couriers deliver dozens of packages in one stop instead of driving door to door',
              'They automatically recycle plastic bubble wrap inside each slot',
              'They prevent shoppers from ordering apparel online'
            ],
            answer: 1, evidenceId: 'b205r7',
            explainVi: 'Nhân viên giao 40 kiện hàng tại 1 điểm tủ khóa thay vì chạy gõ cửa 40 nhà riêng lẻ, giảm tới 30% phát thải.'
          },
          {
            id: 'b205r8', qNum: 8, type: 'Inference',
            stem: 'What can be inferred about "consolidated green shipping" in paragraph 4?',
            options: [
              'It requires buyers to wait slightly longer in exchange for lower waste and small rewards',
              'It delivers parcels within two hours using drones',
              'It charges customers double the standard shipping fee',
              'It is available only for highland coffee orders'
            ],
            answer: 0, evidenceId: 'b205r7',
            explainVi: 'Gom đơn trong tuần vào một hộp chung và "rewarding patience with small loyalty discounts" → chấp nhận chờ chậm hơn chút để giảm rác và nhận điểm thưởng.'
          },
          {
            id: 'b205r9', qNum: 9, type: 'EXCEPT',
            stem: 'According to paragraph 5, shoppers can reduce e-commerce waste by doing all of the following EXCEPT ______.',
            options: [
              'checking verified garment size charts before ordering',
              'combining routine household items into a single weekly order',
              'choosing nearby parcel pickup lockers',
              'boycotting online shopping platforms permanently'
            ],
            answer: 3, evidenceId: 'b205r9',
            explainVi: 'Tác giả khuyên kiểm tra bảng size, gom đơn tuần và chọn tủ nhận hàng — KHÔNG kêu gọi tẩy chay mua sắm trực tuyến.'
          },
          {
            id: 'b205r10', qNum: 10, type: 'Main Idea',
            stem: 'Which title best reflects the balanced perspective of the entire passage?',
            options: [
              'Why Online Shopping Should Be Banned in Big Cities',
              'Making Digital Retail Sustainable Through Smarter Logistics and Mindful Habits',
              'How to Launch a Profitable Clothing Brand on Social Media',
              'The Decline of Rural Craftsmanship in the Internet Age'
            ],
            answer: 1, evidenceId: 'b205r10',
            explainVi: 'Toàn bài ghi nhận lợi ích của TMĐT, chỉ rõ chi phí ẩn về rác thải/đổi trả và nêu giải pháp logistics thông minh + thói quen tiêu dùng tỉnh táo.'
          }
        ]
      },
      writing: {
        task1: {
          register: 'Thư khiếu nại trang trọng (Formal Complaint Email • ≥120 từ • 1/3 điểm)',
          title: 'Khiếu nại đơn hàng mua trực tuyến giao thiếu phụ kiện và đóng gói sơ sài',
          promptEn: `Three days ago, you ordered a wireless ergonomic keyboard and matching mouse bundle (Order #VN-8492) from an online electronics store called DigiHome. When the parcel arrived yesterday, the cardboard box was crushed and the wireless mouse and USB receiver were missing inside.

Write a formal email to DigiHome Customer Support. In your email, you should:
• provide the order details and describe the condition of the parcel upon arrival;
• explain what items were missing and how this affects your work;
• request either an urgent shipment of the missing items or a full refund.`,
          outlineVi: [
            'Mở thư: Nêu mã đơn hàng #VN-8492 đặt 3 ngày trước và mục đích thông báo sự cố thiếu hàng.',
            'Thân thư 1: Mô tả cụ thể hộp giấy bị móp méo thiếu đệm chống sốc, mở ra chỉ có bàn phím còn thiếu chuột không dây và đầu thu USB — làm gián đoạn công việc soạn thảo hằng ngày.',
            'Thân thư 2: Yêu cầu gửi bù hỏa tốc trong vòng 3 ngày làm việc không tính phí vận chuyển, hoặc hoàn tiền 100% nếu hết hàng; đính kèm ảnh mở hộp.',
            'Kết thư: Mong phản hồi sớm trong 24 giờ + Yours faithfully.'
          ],
          phrases: [
            'I am writing regarding Order #VN-8492, placed on your online store three days ago.',
            'Upon opening the crushed parcel, I discovered to my disappointment that...',
            'Because I rely on this bundle for daily remote work, this omission has...',
            'I have attached clear unboxing photographs for your verification.',
            'I would appreciate either an expedited dispatch of the missing components or a full refund.'
          ],
          modelEn: `Dear DigiHome Customer Support Team,

I am writing regarding Order #VN-8492 for a wireless ergonomic keyboard and mouse bundle, which I placed on your website three days ago and received yesterday afternoon.

Unfortunately, the parcel arrived in poor condition: the outer cardboard box was visibly crushed on one side and lacked protective bubble wrap. Upon opening the package, I discovered that while the keyboard was present, both the wireless mouse and the USB receiver were completely missing. Because the keyboard cannot connect without that shared receiver, I am currently unable to use the set for my daily remote office work.

I have attached photographs of the damaged box and the shipping invoice for your verification. Could you please arrange an urgent, free-of-charge shipment of the missing mouse and USB receiver within three working days? Alternatively, if the bundle is out of stock, I would request a full refund and prepaid pickup of the keyboard.

Thank you for your prompt assistance. I look forward to your reply within twenty-four hours.

Yours faithfully,
Khanh Vo`,
          rubricVi: 'Đạt chuẩn B2+ (8.0): Rõ ràng, chặt chẽ, nêu đầy đủ bằng chứng (ảnh mở hộp + hóa đơn) và đề xuất giải quyết chuyên nghiệp 2 phương án, ~185 từ.'
        },
        task2: {
          essayType: 'Luận Quan điểm (Opinion Essay • ≥250 từ • 2/3 điểm)',
          title: 'Có nên áp dụng quy định giới hạn độ tuổi và thời gian dùng mạng xã hội cho thanh thiếu niên?',
          promptEn: `Several countries are considering laws that restrict social media access for users under sixteen and require platforms to enforce daily time limits for teenagers.

To what extent do you agree or disagree that strict legal restrictions on teenage social media use are necessary? Write at least 250 words.`,
          outlineVi: [
            'Mở bài: Nêu thực tế nhiều nước siết luật mạng xã hội với người dưới 16 tuổi + Nêu lập trường rõ: Đồng tình với việc thiết lập rào cản pháp lý về thiết kế thuật toán & giới hạn khung giờ ban đêm, nhưng phải đi đôi với giáo dục kỹ năng số thay vì chỉ cấm đoán cứng nhắc.',
            'Thân bài 1 — Vì sao cần quy định pháp lý chặt chẽ: Thuật toán video ngắn được thiết kế gây nghiện vượt quá khả năng tự kiểm soát của não bộ tuổi dậy thì → gây thiếu ngủ, lo âu so sánh ngoại hình và giảm tập trung học tập; cha mẹ đơn lẻ khó chống lại nền tảng tỷ đô nếu không có luật.',
            'Thân bài 2 — Lưu ý thực thi thông minh để không phản tác dụng: Cấm tuyệt đối có thể khiến trẻ dùng tài khoản giả lách luật và mất đi kênh học ngoại ngữ/kết nối tích cực → Luật nên tập trung khóa thuật toán gây nghiện, bật chế độ nghỉ tự động sau 22:00 và kết hợp dạy kỹ năng sử dụng mạng lành mạnh ở trường học.',
            'Kết bài: Khẳng định quy định pháp lý có trọng tâm kết hợp đồng hành gia đình là hướng đi cần thiết và nhân văn nhất.'
          ],
          phrases: [
            'Growing evidence linking heavy social media use to teenage anxiety has prompted...',
            'I largely agree that legal safeguards are urgently needed, provided they target...',
            'First, adolescent brains are uniquely vulnerable to engagement-driven algorithms...',
            'However, a blanket ban alone risks pushing teenagers toward unmonitored workarounds.',
            'In conclusion, sensible legal limits paired with digital literacy education offer...'
          ],
          modelEn: `Mounting psychological research linking heavy social media exposure to sleep deprivation and anxiety among adolescents has prompted several governments to propose age restrictions and mandatory daily time caps. I largely agree that legal safeguards are necessary to protect teenagers, although regulations should focus on curbing addictive platform designs alongside family digital education rather than relying solely on blunt bans.

First and foremost, individual parents cannot realistically compete against billion-dollar recommendation algorithms without legal support. Short-video feeds and endless notification loops are deliberately engineered to maximize screen time, exploiting developing teenage brains that have not yet built mature impulse control. As a result, millions of middle-school students routinely stay awake past midnight scrolling through idealized images, leading to chronic fatigue, weakened classroom concentration, and unhealthy body-image comparisons. Requiring platforms to verify ages responsibly, disable autoplay after 10:00 p.m., and default teenage accounts to private settings provides essential baseline protection—much like age rules already accepted for driving or alcohol.

At the same time, policymakers must recognize that total prohibition carries practical flaws. Tech-savvy adolescents often bypass blanket bans using fake birthdates or parents’ devices, driving their online activity underground where adults cannot offer guidance. Moreover, curated educational channels, science communities, and language-exchange groups bring genuine intellectual value when used in moderation. Consequently, legal limits work best when paired with school digital-literacy classes and regular screen-free family hobbies that fulfill teenagers’ need for real-world belonging.

In conclusion, leaving teenagers unprotected against addictive social media algorithms has proven deeply harmful. Enacting smart legal restrictions on youth platform design, reinforced by open parental guidance, is both necessary and overdue.`,
          rubricVi: 'Đạt chuẩn B2+ / C1 tiệm cận (8.0–8.5): Lập luận sắc sảo, có so sánh thuyết phục ("much like age rules already accepted for driving") và chỉ ra giới hạn của cấm tuyệt đối, ~290 từ.'
        }
      },
      speaking: {
        part1: [
          {
            topicEn: 'Let’s talk about online shopping.',
            questions: [
              { q: 'What kinds of items do you prefer buying online versus in physical stores?', sample: 'I usually buy books, household supplies, and phone accessories online because prices are transparent, whereas I prefer buying shoes and formal clothes in person to check fit and fabric quality.' },
              { q: 'Do you always read customer reviews before placing an online order?', sample: 'Yes, I always filter for reviews with real customer photos and pay special attention to three-star ratings, which tend to be the most honest and balanced.' },
              { q: 'Have you ever received an online order that disappointed you?', sample: 'Once I ordered a winter coat that looked thick online, yet arrived much thinner than advertised. Fortunately, the store processed a refund within three days.' }
            ]
          },
          {
            topicEn: 'Now, let’s talk about social media.',
            questions: [
              { q: 'How much time do you spend on social media on a typical day?', sample: 'I try to limit myself to roughly thirty minutes in the evening—mostly checking messages from family and following a few English learning pages.' },
              { q: 'What is one positive benefit social media has brought to your life?', sample: 'It helps me stay closely connected with university classmates who now live in different provinces and countries without expensive international call charges.' },
              { q: 'Do you think people share too much personal information online nowadays?', sample: 'Definitely. Posting real-time travel check-ins or children’s school uniforms publicly can create unnecessary safety and privacy risks.' }
            ]
          }
        ],
        part2: {
          situationEn: 'Your grandmother is turning seventy-five next month, and your extended family wants to celebrate her milestone birthday thoughtfully. Three celebration styles are proposed:',
          options: [
            { label: 'Option A', text: 'Cooking a home-style family banquet at her house with grandchildren performing songs and gifting a printed family photo book' },
            { label: 'Option B', text: 'Booking a crowded banquet hall at a downtown hotel for 150 acquaintances' },
            { label: 'Option C', text: 'Taking her on a fast-paced three-city group bus tour' }
          ],
          frameworkVi: [
            'Chọn Option A (Tiệc gia đình ấm cúng tại nhà với các món bà thích, con cháu văn nghệ và tặng cuốn album ảnh đại gia đình).',
            '2 ưu điểm: Không gian quen thuộc giúp bà thoải mái nghỉ ngơi không mệt mỏi; tràn ngập tình cảm chân thành và cuốn album ảnh in chữ to giúp bà ngắm lại mỗi ngày.',
            'Phản biện B & C: Tiệc khách sạn 150 người quá ồn ào, hình thức và khiến người lớn tuổi mệt vì tiếp khách lạ; tour xe buýt đi 3 thành phố quá gấp gáp và vất vả cho sức khỏe tuổi 75.'
          ],
          modelSpeech: `Celebrating a grandmother’s seventy-fifth birthday should center entirely on her comfort, joy, and closeness to loved ones. That is why I wholeheartedly favor Option A: a warm home-style banquet with grandchildren performing songs and presenting a printed family photo book.

First, hosting the celebration at home lets my grandmother relax in familiar surroundings without enduring traffic or loud microphones, and she can rest comfortably whenever she feels tired. Second, home-cooked favorite dishes and a printed photo book full of family memories touch the heart far more deeply than expensive commercial venues.

In contrast, booking a crowded hotel hall for 150 acquaintances often turns into a formal, exhausting social duty where the birthday honoree barely gets five quiet minutes with her own grandchildren. Likewise, a fast-paced three-city bus tour involves long sitting hours and rushed sightseeing that would quickly drain the energy of a seventy-five-year-old.

All things considered, an intimate home celebration filled with warmth and music is the most meaningful gift.`
        },
        part3: {
          centralTopic: 'Online shopping has reshaped both convenience and consumer habits',
          nodes: {
            top: 'Saves travel time & effort',
            left: 'Offers wide price comparison',
            right: 'Risks impulse overspending',
            ownIdea: '[Your own idea] → Challenges traditional neighborhood shops'
          },
          modelSpeech: `Online shopping has moved from an occasional novelty to an everyday pillar of modern life, transforming how families spend both time and money.

First, digital retail saves enormous commuting effort. Busy parents and office workers can restock groceries or school supplies in five minutes instead of battling rush-hour traffic and parking queues. Second, online marketplaces create transparent price and review comparisons, helping informed buyers avoid overpriced goods and access niche products unavailable locally. Third, however, effortless one-click checkouts and flash-sale countdowns easily trigger impulsive overspending on discounted items people barely use.

Adding my own perspective, rapid e-commerce growth puts real pressure on small traditional neighborhood shops, pushing local merchants to adapt by offering warmer personal service and online pickup options.

Ultimately, online shopping is a wonderful convenience when consumers practice mindful budgeting and support sustainable delivery habits.`,
          followUps: [
            { q: 'Will physical shopping streets and markets eventually disappear?', sample: 'Unlikely—people still crave tactile experiences, fresh local markets, trying on garments, and socializing with friends over coffee while browsing shops.' },
            { q: 'How can small traditional shop owners compete with giant e-commerce platforms?', sample: 'By focusing on trusted curation, immediate face-to-face advice, after-sales repair service, and adding simple local online ordering through messaging apps.' },
            { q: 'Should young teenagers be allowed to have their own online shopping accounts?', sample: 'Only under supervised monthly spending caps, which actually serves as a safe, practical way to teach budgeting before adulthood.' }
          ]
        }
      }
    }
  ];

  if (Array.isArray(window.VSTEP_EXAMS_B2)) {
    window.VSTEP_EXAMS_B2 = window.VSTEP_EXAMS_B2.concat(MORE_B2);
  } else {
    window.VSTEP_EXAMS_B2 = MORE_B2;
  }
})();

{
  const exam = window.VSTEP_EXAMS_B2.find(e => e.id === "b2-04");
  const recordings = [
  {
    "part": 0,
    "id": "b2-04-extra0",
    "title": "Visitor badges",
    "lines": [
      {
        "speaker": "Host",
        "en": "Our guests will collect badges at reception. Staff helping with tours should keep their usual cards visible; the green ribbons on my desk are for guests who want a tour in French.",
        "vi": "Khách nhận thẻ ở lễ tân. Nhân viên hướng dẫn đeo thẻ thường; ruy băng xanh dành cho khách muốn nghe tiếng Pháp."
      }
    ],
    "questions": [
      {
        "stem": "What does a green ribbon indicate?",
        "options": [
          "A member of staff",
          "A visitor without a badge",
          "A visitor's language preference",
          "An available tour guide"
        ],
        "answer": 2,
        "explainVi": "Ruy băng dành cho khách chọn tiếng Pháp.",
        "qNum": 13
      }
    ]
  },
  {
    "part": 0,
    "id": "b2-04-extra1",
    "title": "Interview room",
    "lines": [
      {
        "speaker": "Coordinator",
        "en": "The interviews are still upstairs. If you arrive early, wait in the downstairs lounge. The chairs outside the interview room have been removed so that deliveries can pass.",
        "vi": "Phỏng vấn vẫn ở lầu trên. Nếu đến sớm hãy đợi ở sảnh dưới; ghế trước phòng đã dọn để giao hàng."
      }
    ],
    "questions": [
      {
        "stem": "Where should an early candidate wait?",
        "options": [
          "By the delivery door",
          "Outside the interview room",
          "In the upstairs office",
          "In the downstairs lounge"
        ],
        "answer": 3,
        "explainVi": "Sảnh dưới là chỗ chờ; lầu trên vẫn là nơi phỏng vấn.",
        "qNum": 14
      }
    ]
  },
  {
    "part": 0,
    "id": "b2-04-extra2",
    "title": "Lunch receipts",
    "lines": [
      {
        "speaker": "Clerk",
        "en": "For yesterday's client lunch, attach the restaurant receipt to your claim. A card slip shows how much you paid but not what you ordered, so it cannot replace the receipt.",
        "vi": "Chi phí bữa trưa với khách hôm qua cần hóa đơn nhà hàng. Phiếu thẻ chỉ có số tiền chứ không ghi món nên không thay được hóa đơn."
      }
    ],
    "questions": [
      {
        "stem": "Why is a card slip insufficient for this claim?",
        "options": [
          "It has no total.",
          "It is from yesterday.",
          "It lacks item details.",
          "It omits the table number."
        ],
        "answer": 2,
        "explainVi": "Phiếu thẻ không cho biết đã gọi món gì.",
        "qNum": 15
      }
    ]
  },
  {
    "part": 0,
    "id": "b2-04-extra3",
    "title": "Printer proofs",
    "lines": [
      {
        "speaker": "Editor",
        "en": "You can mark corrections on the printed proof in blue or black. Please leave red to the designer, who uses it to show which changes have already been made.",
        "vi": "Có thể sửa bản in thử bằng bút xanh hay đen. Màu đỏ dành cho người thiết kế để đánh dấu thay đổi đã làm."
      }
    ],
    "questions": [
      {
        "stem": "What does red ink show on a proof?",
        "options": [
          "An urgent request",
          "A spelling error",
          "A completed change",
          "A client comment"
        ],
        "answer": 2,
        "explainVi": "Nhà thiết kế dùng đỏ để đánh dấu đã thực hiện.",
        "qNum": 16
      }
    ]
  },
  {
    "part": 0,
    "id": "b2-04-extra4",
    "title": "Workshop cancellation",
    "lines": [
      {
        "speaker": "Trainer",
        "en": "Friday's presentation workshop is full. If you can no longer attend, cancel through your booking email. Passing your seat to a friend would skip the colleagues already on our waiting list.",
        "vi": "Lớp thuyết trình thứ Sáu đã đầy. Nếu bận hãy hủy qua email đặt chỗ. Nhường cho bạn sẽ bỏ qua đồng nghiệp đang chờ."
      }
    ],
    "questions": [
      {
        "stem": "How should an unused workshop place be released?",
        "options": [
          "Invite a friend",
          "Tell the receptionist on Friday",
          "Delete the calendar event",
          "Use the booking email"
        ],
        "answer": 3,
        "explainVi": "Hủy qua email để phân chỗ theo danh sách chờ.",
        "qNum": 17
      }
    ]
  },
  {
    "part": 1,
    "id": "b2-04-extra5",
    "title": "A cover shift",
    "lines": [
      {
        "speaker": "Lan",
        "en": "I can cover the first hour of your desk shift. After that I'm showing a visitor round. Could the visitor come earlier?",
        "vi": "Mình trực giúp giờ đầu, sau đó phải đưa khách tham quan. Khách có thể đến sớm hơn không?"
      },
      {
        "speaker": "Paul",
        "en": "Her train ticket is fixed. My meeting may finish early, but I don't want you waiting for me without a plan.",
        "vi": "Vé tàu của cô ấy cố định. Cuộc họp của mình có thể xong sớm nhưng không nên để bạn chờ thiếu phương án."
      },
      {
        "speaker": "Lan",
        "en": "What about Mia? She knows the booking system. Last week she couldn't cover because she had no key.",
        "vi": "Còn Mia? Cô ấy biết hệ thống đặt chỗ. Tuần trước cô ấy không thay được vì thiếu chìa khóa."
      },
      {
        "speaker": "Paul",
        "en": "She's free after ten. I'll put a spare key in the signed collection box and message her the visitor's name, so she knows whom to send upstairs.",
        "vi": "Sau mười giờ cô ấy rảnh. Mình sẽ để chìa dự phòng trong hộp nhận có ký tên và nhắn tên khách để cô ấy biết ai cần hướng dẫn lên lầu."
      }
    ],
    "questions": [
      {
        "stem": "What limits Lan's cover time?",
        "options": [
          "A train she must catch",
          "A key she must collect",
          "A meeting she chairs",
          "A visitor she must guide"
        ],
        "answer": 3,
        "explainVi": "Lan phải đưa khách tham quan sau giờ đầu.",
        "qNum": 18
      },
      {
        "stem": "Why is an early finish to Paul's meeting inadequate as a plan?",
        "options": [
          "The meeting was cancelled.",
          "It is held upstairs.",
          "Its finishing time is uncertain.",
          "It requires both staff members."
        ],
        "answer": 2,
        "explainVi": "Paul nói có thể xong sớm nhưng không muốn Lan phải chờ.",
        "qNum": 19
      },
      {
        "stem": "What prevented Mia from covering last week?",
        "options": [
          "She was guiding the visitor.",
          "She did not know the software.",
          "She lacked access to the desk.",
          "She could not sign her name."
        ],
        "answer": 2,
        "explainVi": "Mia biết hệ thống nhưng tuần trước thiếu chìa khóa.",
        "qNum": 20
      },
      {
        "stem": "Why send Mia the visitor's name?",
        "options": [
          "To direct the correct person upstairs",
          "To rearrange the meeting",
          "To book another tour",
          "To buy a ticket"
        ],
        "answer": 0,
        "explainVi": "Mia cần biết ai phải được chỉ lên lầu.",
        "qNum": 21
      }
    ]
  },
  {
    "part": 1,
    "id": "b2-04-extra6",
    "title": "A shorter proposal",
    "lines": [
      {
        "speaker": "Minh",
        "en": "I've cut our proposal to two pages. I removed the example about the shop with six branches because it took half a page.",
        "vi": "Mình đã rút đề xuất còn hai trang, bỏ ví dụ cửa hàng sáu chi nhánh vì nó dài nửa trang."
      },
      {
        "speaker": "Eva",
        "en": "That was the only part showing what a client actually gets. Could we keep the example and shorten the history of our company instead?",
        "vi": "Đó là phần duy nhất cho thấy khách thực sự nhận được gì. Hay giữ ví dụ và rút lịch sử công ty?"
      },
      {
        "speaker": "Minh",
        "en": "The founder likes that history. He asked us to mention the first office over the station.",
        "vi": "Nhà sáng lập thích lịch sử đó. Ông yêu cầu nhắc văn phòng đầu trên ga."
      },
      {
        "speaker": "Eva",
        "en": "One sentence would do that. Ask the shop before naming it, though. We promised not to publish the sales figures.",
        "vi": "Một câu là đủ. Nhưng nhớ hỏi trước khi nêu tên cửa hàng; mình hứa không công bố số liệu bán hàng."
      },
      {
        "speaker": "Minh",
        "en": "I'll describe the work without figures and send them the paragraph to approve. That also gives us a chance to check whether all six branches used it.",
        "vi": "Mình sẽ mô tả công việc không kèm số và gửi họ duyệt đoạn đó. Cũng có thể kiểm tra liệu cả sáu chi nhánh đã dùng chưa."
      }
    ],
    "questions": [
      {
        "stem": "Why had Minh removed the shop example?",
        "options": [
          "The founder disliked the client.",
          "The client rejected all publicity.",
          "The shop had closed.",
          "It occupied too much space."
        ],
        "answer": 3,
        "explainVi": "Ví dụ chiếm tới nửa trang.",
        "qNum": 22
      },
      {
        "stem": "What value does Eva see in the example?",
        "options": [
          "It makes the service concrete.",
          "It compares prices.",
          "It explains railway history.",
          "It lists every employee."
        ],
        "answer": 0,
        "explainVi": "Ví dụ cho thấy khách thực tế nhận được gì.",
        "qNum": 23
      },
      {
        "stem": "How could the founder's request still be met?",
        "options": [
          "Remove the reference to the station.",
          "Add another page of history.",
          "Replace the client with the founder.",
          "Mention the first office briefly."
        ],
        "answer": 3,
        "explainVi": "Eva nói một câu đủ nhắc văn phòng đầu.",
        "qNum": 24
      },
      {
        "stem": "What detail remains to be verified with the shop?",
        "options": [
          "Its founder's name",
          "Its current address",
          "How widely the work was used across branches",
          "Its profit figures"
        ],
        "answer": 2,
        "explainVi": "Minh muốn kiểm tra cả sáu chi nhánh có thực sự sử dụng không.",
        "qNum": 25
      }
    ]
  },
  {
    "part": 2,
    "id": "b2-04-extra7",
    "title": "Teaching the desk twice",
    "lines": [
      {
        "speaker": "Supervisor",
        "en": "When I first trained reception staff I gave an impressive tour. I could demonstrate ten tasks before lunch. Then a new employee admitted she had never actually touched the keyboard. She had watched me solve every problem. On her second morning I sat beside her and asked her to make a practice booking. I kept my hands in my pockets, which was harder than it sounds. When she hesitated I asked what she expected the next button to do. Her answer showed that the word return meant returning money to her, while in our system it meant returning to the previous page. My demonstration had hidden that difference. We wrote a note beside the screen and tried another booking. I still demonstrate tasks that cannot be safely reversed. For routine tasks, however, I let the learner make the first attempt in a practice account. Now I judge a training session by what the learner can do after I leave the desk.",
        "vi": "Trước kia tôi hướng dẫn lễ tân rất ấn tượng, làm mẫu mười việc trước bữa trưa. Một nhân viên mới thú nhận chưa hề chạm bàn phím. Sáng sau tôi ngồi cạnh để cô ấy đặt thử, giữ hai tay trong túi. Khi cô ngập ngừng, tôi hỏi cô nghĩ nút tiếp theo làm gì. Cô tưởng return là hoàn tiền, còn hệ thống dùng nó để quay về trang trước. Làm mẫu đã che mất khác biệt đó. Chúng tôi ghi chú cạnh màn hình và thử lại. Việc không thể hoàn tác an toàn tôi vẫn làm mẫu. Với việc thường lệ, người học thử trước trên tài khoản tập. Giờ tôi đánh giá buổi học qua việc họ tự làm được sau khi tôi rời bàn."
      }
    ],
    "questions": [
      {
        "stem": "What did the employee's admission reveal?",
        "options": [
          "She had missed the tour.",
          "The keyboard was damaged.",
          "She already knew all ten tasks.",
          "The demonstration offered no hands-on practice."
        ],
        "answer": 3,
        "explainVi": "Cô chỉ quan sát, chưa chạm bàn phím.",
        "qNum": 26
      },
      {
        "stem": "Why keep hands in pockets during the practice booking?",
        "options": [
          "To resist taking over the task",
          "To signal the session was over",
          "To hide the notes",
          "To keep the employee away from the desk"
        ],
        "answer": 0,
        "explainVi": "Người hướng dẫn muốn chính học viên thao tác.",
        "qNum": 27
      },
      {
        "stem": "How did the employee interpret “return”?",
        "options": [
          "Repeat a booking",
          "Open an earlier page",
          "Give money back",
          "End a shift"
        ],
        "answer": 2,
        "explainVi": "Cô hiểu là hoàn tiền thay vì quay lại trang.",
        "qNum": 28
      },
      {
        "stem": "Which tasks does the trainer still demonstrate first?",
        "options": [
          "Those with unclear labels only",
          "Every routine booking",
          "Tasks completed before lunch",
          "Actions difficult to undo safely"
        ],
        "answer": 3,
        "explainVi": "Người nói giữ làm mẫu cho tác vụ không thể hoàn tác an toàn.",
        "qNum": 29
      },
      {
        "stem": "What is now the trainer's main measure of success?",
        "options": [
          "Independent performance later",
          "Speed of the tour",
          "Number of notes beside the screen",
          "Time spent watching"
        ],
        "answer": 0,
        "explainVi": "Thước đo là việc học viên làm được sau khi người hướng dẫn rời bàn.",
        "qNum": 30
      }
    ]
  },
  {
    "part": 2,
    "id": "b2-04-extra8",
    "title": "The empty suggestion box",
    "lines": [
      {
        "speaker": "Owner",
        "en": "The suggestion box outside my office stayed empty for months. I assumed the staff were content until I overheard two drivers discussing how to load our vans more efficiently. When I asked why they hadn't used the box, one driver said the last suggestion he submitted had vanished. In fact I had acted on it, but I had never told him. I moved the box to the lunchroom, expecting more privacy to help. For two weeks nothing changed. Then I pinned up his old suggestion with a photograph of the altered loading shelf and, with his permission, his name. The next note asked why we still wrapped small orders separately. We tried packing two together and found that customers often needed them delivered to different doors. So we kept the separate wrapping and posted that explanation too. An idea need not be adopted to deserve a reply. The box now contains fewer requests than the online form at our other branch, but I won't rank the branches by that figure. Several people here prefer to bring a sample to the weekly meeting and show us exactly what they mean.",
        "vi": "Hộp góp ý ngoài văn phòng tôi trống mấy tháng. Tôi tưởng nhân viên hài lòng cho tới khi nghe hai tài xế bàn cách xếp xe hiệu quả. Một người nói góp ý cũ của anh biến mất. Tôi đã làm theo nhưng chưa báo anh. Tôi chuyển hộp tới phòng ăn cho kín đáo hơn; hai tuần vẫn trống. Tôi đăng góp ý cũ kèm ảnh kệ đã sửa và tên anh sau khi xin phép. Góp ý kế hỏi vì sao gói riêng đơn nhỏ. Thử gộp hai đơn mới thấy khách hay cần giao ở hai cửa khác nhau. Chúng tôi giữ cách gói riêng và công khai lý do. Ý tưởng không được áp dụng vẫn xứng đáng có lời đáp. Hộp nhận ít ý kiến hơn biểu mẫu mạng ở chi nhánh khác nhưng tôi không dùng số đó xếp hạng vì nhiều người thích mang mẫu tới họp để giải thích trực tiếp."
      }
    ],
    "questions": [
      {
        "stem": "What first challenged the owner's assumption about staff satisfaction?",
        "options": [
          "A damaged shelf",
          "A complaint from a customer",
          "A conversation between drivers",
          "An online survey"
        ],
        "answer": 2,
        "explainVi": "Hai tài xế bàn cách cải thiện dù hộp trống.",
        "qNum": 31
      },
      {
        "stem": "Why did one driver think his earlier idea had vanished?",
        "options": [
          "The lunchroom was closed.",
          "His name was misspelled.",
          "He received no feedback.",
          "Another branch claimed it."
        ],
        "answer": 2,
        "explainVi": "Chủ đã làm theo nhưng không báo anh biết.",
        "qNum": 32
      },
      {
        "stem": "Which action was followed by a new written suggestion?",
        "options": [
          "Showing a previous suggestion's outcome",
          "Buying a larger box",
          "Moving the office upstairs",
          "Opening a second branch"
        ],
        "answer": 0,
        "explainVi": "Sau khi đăng ảnh kệ đã sửa mới xuất hiện góp ý kế.",
        "qNum": 33
      },
      {
        "stem": "Why retain separate wrapping?",
        "options": [
          "The new materials cost more.",
          "The drivers refused to test combined packs.",
          "Customers wanted larger orders.",
          "Orders could have different delivery points."
        ],
        "answer": 3,
        "explainVi": "Khách thường cần giao ở hai cửa khác nhau.",
        "qNum": 34
      },
      {
        "stem": "Why avoid ranking branches by written suggestions?",
        "options": [
          "The branches use identical forms.",
          "The owner dislikes photographs.",
          "Every suggestion produces a change.",
          "Other ways of contributing are common."
        ],
        "answer": 3,
        "explainVi": "Có người mang mẫu đến họp, không thể hiện trong số ghi ra.",
        "qNum": 35
      }
    ]
  }
];
  for (const {part, ...recording} of recordings) exam.listening[part].recordings.push(recording);
  exam.listening.forEach((p,i)=>{ p.partLabel = ["Part 1 • Thông báo ngắn","Part 2 • Hội thoại","Part 3 • Bài nói"][i]; });
  exam.reading = [exam.reading, ...[
  {
    "title": "What a tailor leaves on the table",
    "topicVi": "Chuyển giao kỹ năng",
    "wordCount": 534,
    "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"b2-04-r0p1\">On her first morning at Field Street Costumes, Rosa found a jacket lying on a table with one sleeve hanging lower than the other. She pointed out the mistake to the woman who had made it. Instead of reaching for her scissors, the woman asked Rosa to look at a photograph clipped to the order form. The actor who would wear the jacket stood with one shoulder lower than the other. On a table the jacket looked wrong; on the actor it would hang straight. Rosa had been hired to help the company record how its older staff worked. Within an hour she had found a good reason to be cautious about the word mistake.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"b2-04-r0p2\">The company had started with three friends making clothes for school plays. Now it supplied theatres in several cities and took on new assistants every summer. Its owner wanted a handbook that would save senior staff from answering the same questions all day. She suggested photographing each stage of making a standard jacket. Rosa tried this with a plain coat and produced twenty clear pictures. An assistant followed them successfully until he reached a customer who wanted to lift both arms above her head during a dance. The handbook showed where to cut the cloth, but offered no clue about when to change the cut.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"b2-04-r0p3\">Rosa returned to the workroom with a different request. Rather than asking a tailor to explain an entire job, she asked to see two jackets that had once looked similar and ended up different. The tailor laid them side by side and talked about the decisions between those two points. One jacket had to survive a quick change in the dark, so ordinary buttons had been replaced with fastenings that could be opened by touch. In the other, buttons were important because the audience would actually see a character struggle to close them. A rule that simply recommended faster fastenings would have spoiled the second scene.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"b2-04-r0p4\">Some staff worried that giving away this knowledge would make them easier to replace. The owner had assumed they would be proud to appear in the handbook. When she heard their concern, she changed the plan. Each example would name the people who had solved the problem and the production for which they had solved it. Staff could remove customer details or decline to include a particular photograph. They would also be given paid time to discuss new examples, rather than being asked to write notes after finishing a shift.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"b2-04-r0p5\">Six months later there were fewer pages than the owner had expected. Assistants still asked questions, and the workroom was certainly no quieter. Yet a change could be heard in the questions themselves. Instead of asking which fastening to use, a newcomer might ask who would need to open it, under what light and in how much time. Senior staff said these were conversations worth having. Rosa kept the picture of the uneven jacket on the first page. Underneath she left space for readers to describe what they would want to know before picking up a pair of scissors. The aim was to give them a way into a decision that another person had already learned to make.</mark></p>",
    "questions": [
      {
        "stem": "Why did the jacket look uneven on the table?",
        "options": [
          "It had been fitted to a particular posture.",
          "A sleeve was unfinished.",
          "A photograph had slipped.",
          "The cloth had stretched overnight."
        ],
        "answer": 0,
        "explainVi": "Vai diễn viên lệch nên áo may theo dáng đó chỉ cân khi mặc.",
        "id": "b2-04-q11",
        "qNum": 11,
        "type": "Inference",
        "evidenceId": "b2-04-r0p1"
      },
      {
        "stem": "What was Rosa employed to do?",
        "options": [
          "Repair returned jackets",
          "Recruit actors",
          "Document experienced workers' methods",
          "Design costumes for schools"
        ],
        "answer": 2,
        "explainVi": "Rosa được thuê để ghi lại cách nhân viên lâu năm làm việc.",
        "id": "b2-04-q12",
        "qNum": 12,
        "type": "Detail",
        "evidenceId": "b2-04-r0p1"
      },
      {
        "stem": "What did the owner hope the handbook would reduce?",
        "options": [
          "The cost of photographs",
          "The variety of theatre orders",
          "The number of summer assistants",
          "Repeated interruptions for familiar questions"
        ],
        "answer": 3,
        "explainVi": "Chủ xưởng muốn thợ chính bớt trả lời cùng câu hỏi cả ngày.",
        "id": "b2-04-q13",
        "qNum": 13,
        "type": "Purpose",
        "evidenceId": "b2-04-r0p2"
      },
      {
        "stem": "Where did the photographic instructions fall short?",
        "options": [
          "They showed the wrong tools.",
          "The pictures were out of order.",
          "They did not cover a performer's unusual movement.",
          "There were no measurements at all."
        ],
        "answer": 2,
        "explainVi": "Điệu múa cần đưa tay lên đầu, đòi đổi đường cắt so với áo mẫu.",
        "id": "b2-04-q14",
        "qNum": 14,
        "type": "Limitation",
        "evidenceId": "b2-04-r0p2"
      },
      {
        "stem": "Why compare two initially similar jackets?",
        "options": [
          "To uncover decisions that led to different designs",
          "To choose which actor looked taller",
          "To establish which jacket cost more",
          "To reuse the older cloth"
        ],
        "answer": 0,
        "explainVi": "Hai áo ban đầu giống nhau giúp làm rõ lý do thiết kế cuối khác nhau.",
        "id": "b2-04-q15",
        "qNum": 15,
        "type": "Method",
        "evidenceId": "b2-04-r0p3"
      },
      {
        "stem": "Why keep ordinary buttons on the second costume?",
        "options": [
          "Difficulty closing them was part of the action.",
          "The theatre could not buy new fastenings.",
          "The actor dressed alone in darkness.",
          "The buttons were invisible to spectators."
        ],
        "answer": 0,
        "explainVi": "Khán giả cần thấy nhân vật loay hoay cài cúc.",
        "id": "b2-04-q16",
        "qNum": 16,
        "type": "Inference",
        "evidenceId": "b2-04-r0p3"
      },
      {
        "stem": "What risk did some experienced staff see?",
        "options": [
          "The owner might stop recording examples.",
          "New assistants might refuse paid work.",
          "Customers might request fewer pictures.",
          "Sharing expertise might weaken their job security."
        ],
        "answer": 3,
        "explainVi": "Thợ sợ chia sẻ kinh nghiệm khiến mình dễ bị thay thế.",
        "id": "b2-04-q17",
        "qNum": 17,
        "type": "Attitude",
        "evidenceId": "b2-04-r0p4"
      },
      {
        "stem": "Which decision gave staff control over their contributions?",
        "options": [
          "Setting ticket prices",
          "Choosing every theatre customer",
          "Declining the use of a photograph",
          "Closing the workshop early"
        ],
        "answer": 2,
        "explainVi": "Nhân viên có quyền từ chối đưa một ảnh vào sách.",
        "id": "b2-04-q18",
        "qNum": 18,
        "type": "Detail",
        "evidenceId": "b2-04-r0p4"
      },
      {
        "stem": "What suggested that the handbook was helping?",
        "options": [
          "Newcomers asked about the conditions of use.",
          "The workshop became silent.",
          "Nobody needed senior tailors.",
          "The handbook grew longer than expected."
        ],
        "answer": 0,
        "explainVi": "Câu hỏi chuyển từ chọn loại khóa sang ai mở, dưới ánh sáng nào, trong bao lâu.",
        "id": "b2-04-q19",
        "qNum": 19,
        "type": "Evidence",
        "evidenceId": "b2-04-r0p5"
      },
      {
        "stem": "Why leave room beneath the first picture?",
        "options": [
          "To collect actors' signatures",
          "To draw a replacement sleeve",
          "To list the price of scissors",
          "To encourage questions before altering a garment"
        ],
        "answer": 3,
        "explainVi": "Khoảng trống mời người đọc xác định cần biết gì trước khi cắt.",
        "id": "b2-04-q20",
        "qNum": 20,
        "type": "Purpose",
        "evidenceId": "b2-04-r0p5"
      }
    ]
  },
  {
    "title": "Three minutes before the meeting",
    "topicVi": "Giao tiếp trong nhóm",
    "wordCount": 527,
    "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"b2-04-r1p1\">If you walked past the glass door of the Monday planning meeting at Shoreline Design, you might guess who led the team by watching who spoke first. It was usually Hugo, a designer with a quick answer to almost any question. His ideas were often good and his colleagues liked him. Yet when a month of late deliveries led the company to review its planning, Hugo himself raised a concern. He could remember several meetings in which his first suggestion had become the plan before anyone had explained what the problem really was. He wondered how many alternatives had never made it into the room.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"b2-04-r1p2\">A colleague called Imani proposed beginning the next meeting in silence. For three minutes each person would write down a possible cause of the delay and one question that needed answering. The notes would go in the middle of the table without names. Hugo expected the exercise to feel like an examination. In fact he found it unusually restful. He could take time to think without feeling responsible for filling every pause. Across the table a new employee wrote down that delivery labels were being printed before customers had confirmed their addresses. She had mentioned this to someone in a corridor but never during a formal discussion.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"b2-04-r1p3\">Reading the notes aloud revealed a problem with the experiment itself. One note said only that somebody ought to fix the software. Nobody could tell which part of the software the writer meant. Another accused the warehouse of ignoring instructions. Without a name attached, it was difficult to ask for an example and easy to imagine a personal attack. Imani collected these notes and invited their authors to rephrase them as questions about observable events. The second note became a request to find out which version of the instructions had reached the warehouse on the day of a particular order.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"b2-04-r1p4\">The team did not decide every issue by counting notes. Five people might independently mention a late van because it was visible through the office window. Only the person printing labels would see an address being changed twice. One observation could therefore deserve more attention than five similar guesses. For each proposed cause the team chose somebody to check one piece of evidence before Friday. On the following Monday the label printer brought a list of corrected addresses. The driver brought times showing that he had often arrived before the parcels were ready. Together their records shifted the discussion away from who had kept whom waiting.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"b2-04-r1p5\">The three minutes of silence remained, although some weeks the team used them to read a customer's message instead of writing. Hugo still spoke more than most people and nobody asked him to pretend to be a different person. What changed was the point at which his voice entered the discussion. By the time he offered a solution, a quieter colleague had already had a chance to shape the question. Looking back, Imani said the silence was useful partly because of what followed it. Had the notes simply been filed away, the exercise might have made everyone feel heard while leaving every decision exactly as it had been before.</mark></p>",
    "questions": [
      {
        "stem": "What troubled Hugo about his influence?",
        "options": [
          "His colleagues often rejected his plans.",
          "He rarely knew the delivery timetable.",
          "An early suggestion could close discussion too soon.",
          "The team expected him to manage drivers."
        ],
        "answer": 2,
        "explainVi": "Đề xuất đầu tiên biến thành kế hoạch trước khi vấn đề được làm rõ.",
        "id": "b2-04-q21",
        "qNum": 21,
        "type": "Attitude",
        "evidenceId": "b2-04-r1p1"
      },
      {
        "stem": "What does “the room” represent in the final sentence of paragraph one?",
        "options": [
          "The warehouse",
          "The printing office",
          "The team's discussion",
          "The customer's address"
        ],
        "answer": 2,
        "explainVi": "Ý tưởng không vào phòng tức chưa bao giờ được đưa ra trao đổi.",
        "id": "b2-04-q22",
        "qNum": 22,
        "type": "Reference",
        "evidenceId": "b2-04-r1p1"
      },
      {
        "stem": "How did Hugo actually experience the silence?",
        "options": [
          "It reminded him of a late delivery.",
          "It made him feel examined.",
          "It prevented him considering alternatives.",
          "It removed pressure to speak immediately."
        ],
        "answer": 3,
        "explainVi": "Anh thấy thư thái vì không cần lấp mọi khoảng lặng.",
        "id": "b2-04-q23",
        "qNum": 23,
        "type": "Response",
        "evidenceId": "b2-04-r1p2"
      },
      {
        "stem": "What had the new employee noticed?",
        "options": [
          "Labels preceded final address confirmation.",
          "Parcels were delivered to corridors.",
          "Drivers printed duplicate orders.",
          "Labels often had no names."
        ],
        "answer": 0,
        "explainVi": "Nhãn được in trước khi khách xác nhận địa chỉ.",
        "id": "b2-04-q24",
        "qNum": 24,
        "type": "Detail",
        "evidenceId": "b2-04-r1p2"
      },
      {
        "stem": "Why was the vague software note hard to act on?",
        "options": [
          "The software had been replaced.",
          "Nobody was allowed to mention software.",
          "The writer had already fixed the issue.",
          "The team could not identify the relevant part."
        ],
        "answer": 3,
        "explainVi": "Ghi chú không nói phần mềm lỗi ở đâu và không có tên để hỏi.",
        "id": "b2-04-q25",
        "qNum": 25,
        "type": "Limitation",
        "evidenceId": "b2-04-r1p3"
      },
      {
        "stem": "What did Imani ask the authors to change?",
        "options": [
          "The date of the meeting",
          "The length of each shift",
          "Accusations into questions that could be checked",
          "Every reference to an order"
        ],
        "answer": 2,
        "explainVi": "Họ viết lại thành câu hỏi về sự việc quan sát được.",
        "id": "b2-04-q26",
        "qNum": 26,
        "type": "Method",
        "evidenceId": "b2-04-r1p3"
      },
      {
        "stem": "Why might five people mention the same van?",
        "options": [
          "They shared a view of it from the office.",
          "They had independently checked its records.",
          "They had all driven it.",
          "The warehouse had sent five complaints."
        ],
        "answer": 0,
        "explainVi": "Xe hiện ngay ngoài cửa sổ nên nhiều người đều thấy.",
        "id": "b2-04-q27",
        "qNum": 27,
        "type": "Inference",
        "evidenceId": "b2-04-r1p4"
      },
      {
        "stem": "What did the driver's times reveal?",
        "options": [
          "Addresses were never changed.",
          "All parcels left before his arrival.",
          "The van was usually at another office.",
          "The parcels often were not ready when he arrived."
        ],
        "answer": 3,
        "explainVi": "Nhật ký cho thấy tài xế hay đến trước lúc hàng sẵn sàng.",
        "id": "b2-04-q28",
        "qNum": 28,
        "type": "Evidence",
        "evidenceId": "b2-04-r1p4"
      },
      {
        "stem": "What changed about Hugo's role?",
        "options": [
          "He stopped suggesting solutions.",
          "He started chairing every meeting.",
          "His contribution came after others could frame the issue.",
          "His speaking time was formally limited."
        ],
        "answer": 2,
        "explainVi": "Hugo vẫn nói nhiều nhưng đồng nghiệp đã kịp định hình câu hỏi.",
        "id": "b2-04-q29",
        "qNum": 29,
        "type": "Contrast",
        "evidenceId": "b2-04-r1p5"
      },
      {
        "stem": "What would have undermined the exercise in Imani's view?",
        "options": [
          "Collecting notes without using them in decisions",
          "Allowing different causes",
          "Reading a customer's message",
          "Letting Hugo participate"
        ],
        "answer": 0,
        "explainVi": "Nếu chỉ cất ghi chú, người tham gia thấy được lắng nghe nhưng quyết định vẫn như cũ.",
        "id": "b2-04-q30",
        "qNum": 30,
        "type": "Inference",
        "evidenceId": "b2-04-r1p5"
      }
    ]
  },
  {
    "title": "A trial shift with two customers",
    "topicVi": "Tuyển dụng và phản hồi",
    "wordCount": 536,
    "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"b2-04-r2p1\">On the application form for a job at the Willow Café, candidates used to be asked whether they worked well under pressure. Almost everybody said yes. The manager, Nessa, could hardly blame them. Anyone who wrote no was unlikely to be invited for an interview. She decided instead to offer a short paid exercise before the café opened. Candidates would take an order from a member of staff acting as a customer. They would have time to look at the menu beforehand, and they would be told exactly what the exercise involved when they accepted the invitation.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"b2-04-r2p2\">The first candidate was a waiter with years of experience. He remembered the entire order and repeated it without looking down. The second wrote each item carefully on a pad. Halfway through her order the customer mentioned that he needed to leave in ten minutes. The waiter had promised that everything would arrive quickly. The second candidate went to ask the cook how long the hot sandwich would take. When she learned that it took twelve minutes, she offered something cold instead. Nessa noticed that her original score sheet gave more points for remembering an order than for finding out whether it could actually be served.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"b2-04-r2p3\">A cook who had watched from the kitchen raised another objection. The customer had mentioned his time limit only to the second candidate. Perhaps the waiter would also have checked with the kitchen if he had heard it. Nessa looked at the notes and realised she had been comparing answers to different questions. For the remaining exercises the customer used the same short description each time. However, he could still respond naturally if a candidate asked for more information. Nessa wanted to compare how people dealt with the same situation, without forcing every conversation to sound like a recording.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"b2-04-r2p4\">One applicant asked if she could read the menu sitting down in a quiet corner. At first Nessa worried that allowing this would make the exercise unfair. Then she considered what the job required. Staff had to move around while serving, but there was no rule that they must learn a new menu standing beside a noisy coffee machine. Giving everybody the option of a quiet place to prepare would leave the actual service task unchanged. She added a note about the option to every invitation, so candidates would not need to guess whether they were permitted to ask.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"b2-04-r2p5\">When the café hired two new staff, Nessa kept the exercise sheets but stopped treating them as a final answer. A short encounter could show whether someone asked a useful question; it could reveal little about how reliably they would turn up on wet winter mornings. The new staff and the cook agreed to meet after the first month to compare the exercise with the job. In that conversation one new waiter said the most helpful moment had come before he was hired. Hearing the cook explain why a promise of quick service could be difficult to keep had shown him how a decision at the counter could change the work of someone he might never see. That was a lesson Nessa wanted all future candidates to take away, whatever the result of their application.</mark></p>",
    "questions": [
      {
        "stem": "Why replace the written question about pressure?",
        "options": [
          "It encouraged almost everyone to give the same favourable answer.",
          "It took too long to mark.",
          "It asked for a reference.",
          "Applicants could not read the form."
        ],
        "answer": 0,
        "explainVi": "Trả lời không chịu được áp lực khó được phỏng vấn nên hầu hết nói có.",
        "id": "b2-04-q31",
        "qNum": 31,
        "type": "Purpose",
        "evidenceId": "b2-04-r2p1"
      },
      {
        "stem": "What could candidates expect before taking the order?",
        "options": [
          "A full shift serving customers",
          "Guaranteed employment",
          "An unpaid rehearsal",
          "A chance to study the menu"
        ],
        "answer": 3,
        "explainVi": "Ứng viên có thời gian xem thực đơn trước bài tập có trả tiền.",
        "id": "b2-04-q32",
        "qNum": 32,
        "type": "Detail",
        "evidenceId": "b2-04-r2p1"
      },
      {
        "stem": "Why was offering cold food appropriate?",
        "options": [
          "The customer had ordered only drinks.",
          "The cook had run out of sandwiches.",
          "It could better fit the customer's time limit.",
          "Cold food earned more points."
        ],
        "answer": 2,
        "explainVi": "Món nóng cần mười hai phút nhưng khách chỉ còn mười phút.",
        "id": "b2-04-q33",
        "qNum": 33,
        "type": "Inference",
        "evidenceId": "b2-04-r2p2"
      },
      {
        "stem": "Which skill did the original score sheet favour?",
        "options": [
          "Recalling items without notes",
          "Choosing a quiet place",
          "Speaking to the cook",
          "Checking preparation time"
        ],
        "answer": 0,
        "explainVi": "Phiếu cũ cho nhiều điểm hơn cho khả năng nhớ đơn.",
        "id": "b2-04-q34",
        "qNum": 34,
        "type": "Limitation",
        "evidenceId": "b2-04-r2p2"
      },
      {
        "stem": "Why did the cook question the comparison?",
        "options": [
          "He had not seen the first exercise.",
          "Both candidates asked for cold food.",
          "The candidates had different menus.",
          "Only one applicant heard the time constraint."
        ],
        "answer": 3,
        "explainVi": "Nhân viên đóng vai khách chỉ nói giới hạn thời gian với người thứ hai.",
        "id": "b2-04-q35",
        "qNum": 35,
        "type": "Fairness",
        "evidenceId": "b2-04-r2p3"
      },
      {
        "stem": "What freedom did the customer retain under the revised procedure?",
        "options": [
          "Choosing a different opening situation",
          "Changing the time limit at will",
          "Answering follow-up questions naturally",
          "Scoring the candidate without a witness"
        ],
        "answer": 2,
        "explainVi": "Mở đầu như nhau nhưng được phản hồi tự nhiên khi ứng viên hỏi.",
        "id": "b2-04-q36",
        "qNum": 36,
        "type": "Detail",
        "evidenceId": "b2-04-r2p3"
      },
      {
        "stem": "Why allow quiet preparation?",
        "options": [
          "The café would be quiet during service.",
          "Memorising a menu in noise was not a job requirement.",
          "All candidates disliked coffee.",
          "Staff could sit while carrying orders."
        ],
        "answer": 1,
        "explainVi": "Việc phục vụ cần di chuyển nhưng học thực đơn không bắt buộc đứng ở chỗ ồn.",
        "id": "b2-04-q37",
        "qNum": 37,
        "type": "Inference",
        "evidenceId": "b2-04-r2p4"
      },
      {
        "stem": "Why mention the quiet corner in every invitation?",
        "options": [
          "To reduce pay for preparation time",
          "To make the option equally visible",
          "To keep customers outside",
          "To prevent candidates from asking questions"
        ],
        "answer": 1,
        "explainVi": "Mọi người biết quyền chọn thay vì phải đoán có được hỏi không.",
        "id": "b2-04-q38",
        "qNum": 38,
        "type": "Purpose",
        "evidenceId": "b2-04-r2p4"
      },
      {
        "stem": "What could the brief encounter scarcely establish?",
        "options": [
          "Whether someone consulted the kitchen",
          "How a customer was greeted",
          "Whether a person recorded an order",
          "Dependability over many months"
        ],
        "answer": 3,
        "explainVi": "Một lần gặp khó cho biết có đi làm đều đặn cả mùa đông.",
        "id": "b2-04-q39",
        "qNum": 39,
        "type": "Limitation",
        "evidenceId": "b2-04-r2p5"
      },
      {
        "stem": "What did the new waiter learn from the cook?",
        "options": [
          "Words said to customers affect colleagues' work.",
          "The counter staff should set cooking times.",
          "Every promise should be refused.",
          "Kitchen staff should take every order."
        ],
        "answer": 0,
        "explainVi": "Lời hứa tại quầy tác động đến người phải thực hiện trong bếp.",
        "id": "b2-04-q40",
        "qNum": 40,
        "type": "Inference",
        "evidenceId": "b2-04-r2p5"
      }
    ]
  }
]];
}

{
  const exam = window.VSTEP_EXAMS_B2.find(e => e.id === "b2-05");
  const recordings = [
  {
    "part": 0,
    "id": "b2-05-extra0",
    "title": "Click and collect",
    "lines": [
      {
        "speaker": "Clerk",
        "en": "Your collection message contains two numbers. Give the clerk the short one next to your name. The longer number under the barcode is for postal returns and won't open the collection locker.",
        "vi": "Tin nhắn nhận hàng có hai số. Đưa nhân viên số ngắn cạnh tên. Số dài dưới mã vạch dùng cho trả hàng qua bưu điện, không mở được tủ."
      }
    ],
    "questions": [
      {
        "stem": "Which number is needed for collection?",
        "options": [
          "The postal return number",
          "The full barcode",
          "The short number beside the name",
          "The final digits of the phone number"
        ],
        "answer": 2,
        "explainVi": "Số ngắn cạnh tên dùng để nhận hàng.",
        "qNum": 13
      }
    ]
  },
  {
    "part": 0,
    "id": "b2-05-extra1",
    "title": "Screen demonstration",
    "lines": [
      {
        "speaker": "Presenter",
        "en": "I'll show the camera live in a minute. The image on screen now was taken with a different lens, borrowed for the studio session. The live demonstration will use the lens included in the box.",
        "vi": "Lát nữa tôi trình diễn máy ảnh trực tiếp. Ảnh đang chiếu chụp bằng ống kính mượn cho buổi chụp; lúc trình diễn sẽ dùng ống có trong hộp."
      }
    ],
    "questions": [
      {
        "stem": "What is special about the image currently displayed?",
        "options": [
          "It was taken live.",
          "It is in the box.",
          "It used a lens outside the standard package.",
          "It shows a damaged camera."
        ],
        "answer": 2,
        "explainVi": "Ống kính chụp ảnh đang chiếu là đồ mượn, khác ống đi kèm.",
        "qNum": 14
      }
    ]
  },
  {
    "part": 0,
    "id": "b2-05-extra2",
    "title": "Refill delivery",
    "lines": [
      {
        "speaker": "Driver",
        "en": "I can take back your empty refill bottles today, even if you haven't washed the labels off. Please leave the caps on. An open bottle can leak the last drops onto the paper parcels.",
        "vi": "Hôm nay tôi nhận lại chai rỗng dù còn nhãn. Hãy vặn nắp để giọt còn sót không rò ra gói giấy."
      }
    ],
    "questions": [
      {
        "stem": "How should empty bottles be prepared for the driver?",
        "options": [
          "Remove all labels",
          "Wrap each in paper",
          "Fill them with water",
          "Close them with their caps"
        ],
        "answer": 3,
        "explainVi": "Nắp đóng tránh giọt sót thấm vào gói giấy.",
        "qNum": 15
      }
    ]
  },
  {
    "part": 0,
    "id": "b2-05-extra3",
    "title": "Sale reminder",
    "lines": [
      {
        "speaker": "Host",
        "en": "The code in our newsletter takes money off the item, but delivery is calculated afterwards. If you're comparing our total with another shop's, continue to the page showing your address first.",
        "vi": "Mã trong bản tin giảm giá món hàng, phí giao tính sau. Nếu so tổng tiền hai cửa hàng hãy tới trang hiện địa chỉ trước."
      }
    ],
    "questions": [
      {
        "stem": "When can the customer make a meaningful total-price comparison?",
        "options": [
          "Before opening the newsletter",
          "As soon as the item discount appears",
          "When the parcel is opened",
          "After address-based delivery costs appear"
        ],
        "answer": 3,
        "explainVi": "Cần biết phí giao theo địa chỉ ngoài giá đã giảm.",
        "qNum": 16
      }
    ]
  },
  {
    "part": 0,
    "id": "b2-05-extra4",
    "title": "Review invitation",
    "lines": [
      {
        "speaker": "Seller",
        "en": "Thanks for trying the travel mug. The review form asks about the lid after a week of use. Please wait until then to answer that part; you can send your comments on the packaging today.",
        "vi": "Cảm ơn bạn dùng thử cốc. Mục về nắp hỏi sau một tuần sử dụng, hãy đợi đủ thời gian; bao bì có thể góp ý hôm nay."
      }
    ],
    "questions": [
      {
        "stem": "Which feedback should be postponed?",
        "options": [
          "Comments about the box",
          "The delivery date",
          "Experience with the lid",
          "The order number"
        ],
        "answer": 2,
        "explainVi": "Mục nắp cần một tuần trải nghiệm.",
        "qNum": 17
      }
    ]
  },
  {
    "part": 1,
    "id": "b2-05-extra5",
    "title": "A parcel for the neighbours",
    "lines": [
      {
        "speaker": "Tia",
        "en": "The tracking page says my kettle was delivered to a neighbour. Our building has twenty flats. I wish the driver had left a name.",
        "vi": "Trang theo dõi nói ấm nước giao cho hàng xóm. Tòa nhà hai mươi căn; ước gì tài xế để lại tên."
      },
      {
        "speaker": "Bo",
        "en": "Open the delivery details, not just the headline. Mine had a picture of the door. I recognised the painted tiles even though the number wasn't visible.",
        "vi": "Mở chi tiết giao hàng, đừng chỉ xem tiêu đề. Của mình có ảnh cửa; mình nhận ra gạch sơn dù không thấy số."
      },
      {
        "speaker": "Tia",
        "en": "There is a picture, but it's our old entrance. We moved two weeks ago. I changed the address in my account yesterday.",
        "vi": "Có ảnh nhưng là lối vào cũ. Nhà mình chuyển hai tuần rồi; hôm qua mình đổi địa chỉ tài khoản."
      },
      {
        "speaker": "Bo",
        "en": "When did you place the order? Changing an account doesn't necessarily change a parcel already labelled.",
        "vi": "Bạn đặt khi nào? Đổi tài khoản chưa chắc đổi được kiện đã dán nhãn."
      },
      {
        "speaker": "Tia",
        "en": "Last month. I'll call the old building office before reporting a missing delivery. If they've got it, my sister can collect it on her way home.",
        "vi": "Tháng trước. Mình gọi ban quản lý nhà cũ trước khi báo thất lạc. Nếu họ đang giữ, chị mình có thể ghé nhận khi về."
      }
    ],
    "questions": [
      {
        "stem": "Why is the word “neighbour” unhelpful to Tia?",
        "options": [
          "She ordered two kettles.",
          "Her sister lives abroad.",
          "Neighbours cannot accept parcels.",
          "Many households share her building."
        ],
        "answer": 3,
        "explainVi": "Tòa nhà có hai mươi căn nên không biết người nhận.",
        "qNum": 18
      },
      {
        "stem": "What helped Bo identify a previous delivery location?",
        "options": [
          "The time of day",
          "A handwritten signature",
          "Distinctive tiles in a photograph",
          "A clear flat number"
        ],
        "answer": 2,
        "explainVi": "Bo nhận ra gạch sơn dù số nhà không rõ.",
        "qNum": 19
      },
      {
        "stem": "Which detail explains why the account update may not have helped?",
        "options": [
          "The kettle was borrowed.",
          "The photo showed no door.",
          "The account belongs to her sister.",
          "The purchase preceded the update."
        ],
        "answer": 3,
        "explainVi": "Đơn đặt tháng trước, địa chỉ tài khoản mới đổi hôm qua.",
        "qNum": 20
      },
      {
        "stem": "What will Tia do first after recognising the entrance?",
        "options": [
          "Contact her former building office",
          "Buy another kettle",
          "Report the driver immediately",
          "Cancel the order"
        ],
        "answer": 0,
        "explainVi": "Tia gọi chỗ cũ trước khi báo giao hàng thất lạc.",
        "qNum": 21
      }
    ]
  },
  {
    "part": 1,
    "id": "b2-05-extra6",
    "title": "Borrowing a coat for a post",
    "lines": [
      {
        "speaker": "Nhi",
        "en": "A small shop lent me a coat to wear in a photo. They didn't pay me, so I was going to post it just like my other pictures.",
        "vi": "Một cửa hàng cho mình mượn áo khoác chụp hình. Họ không trả tiền nên mình định đăng như ảnh thường."
      },
      {
        "speaker": "Kim",
        "en": "Will your followers know you borrowed it? Some ask you where to buy clothes because they think you chose everything yourself.",
        "vi": "Người theo dõi có biết bạn mượn không? Có người hỏi nơi mua vì tưởng bạn tự chọn mọi thứ."
      },
      {
        "speaker": "Nhi",
        "en": "I did choose the colour. The shop asked for a picture by Friday but didn't say what I had to write.",
        "vi": "Màu thì mình tự chọn. Họ yêu cầu ảnh trước thứ Sáu nhưng không quy định phải viết gì."
      },
      {
        "speaker": "Kim",
        "en": "Then say both things in the caption: the shop lent the coat, and the description is yours. If that information is only in a later comment, people may never see it.",
        "vi": "Vậy ghi cả hai ở chú thích: cửa hàng cho mượn áo và lời nhận xét là của bạn. Nếu để ở bình luận sau thì nhiều người có thể không thấy."
      },
      {
        "speaker": "Nhi",
        "en": "Good point. I'll also wait until I've worn it outside. I can describe the pockets now, but I don't yet know whether it feels warm on a windy street.",
        "vi": "Đúng. Mình cũng sẽ chờ mặc ra ngoài. Có thể mô tả túi ngay nhưng chưa biết khi gặp gió có ấm không."
      }
    ],
    "questions": [
      {
        "stem": "Why did Nhi initially plan an ordinary post?",
        "options": [
          "The shop had forbidden a caption.",
          "She had bought the coat herself.",
          "She had received no payment.",
          "Her followers knew the shop."
        ],
        "answer": 2,
        "explainVi": "Nhi nghĩ không nhận tiền nên đăng như ảnh thường.",
        "qNum": 22
      },
      {
        "stem": "Which choice was Nhi's own?",
        "options": [
          "The colour",
          "The posting deadline",
          "The shop's price",
          "The loan period"
        ],
        "answer": 0,
        "explainVi": "Nhi nói màu áo do mình chọn.",
        "qNum": 23
      },
      {
        "stem": "Why does Kim prefer disclosure in the caption?",
        "options": [
          "It is shorter than a photo.",
          "The shop requested it.",
          "A later comment might be overlooked.",
          "It allows editing the product price."
        ],
        "answer": 2,
        "explainVi": "Người xem có thể không đọc bình luận sau.",
        "qNum": 24
      },
      {
        "stem": "What claim does Nhi postpone making?",
        "options": [
          "How many pockets there are",
          "Whether the coat was lent",
          "Which colour she chose",
          "How well it protects her in wind"
        ],
        "answer": 3,
        "explainVi": "Chưa mặc ngoài đường gió nên chưa biết áo ấm thế nào.",
        "qNum": 25
      }
    ]
  },
  {
    "part": 2,
    "id": "b2-05-extra7",
    "title": "A week without the shortcut",
    "lines": [
      {
        "speaker": "Speaker",
        "en": "I used to order household supplies by pressing the buy-again button. It saved time until the day three bottles of cleaner arrived instead of one. The picture on the button looked familiar, but the seller had changed the pack size. I decided to spend a week opening the product page each time. I expected to save money mainly by finding lower prices. In fact the biggest saving came when I looked in the cupboard and found an unopened bottle. Another evening I spent longer choosing washing powder than I would ever want to spend regularly. So I didn't abandon the shortcut completely. I now use a written list inside the cupboard door. If an item is on the list, I check its quantity and the unit price before ordering it again. A low price per bottle can still be a poor choice if a large pack occupies the only shelf we have. My rule is useful because it interrupts a habit at the moment a decision is needed. A rule that made every small purchase feel like an afternoon's work would probably last only a week.",
        "vi": "Tôi từng đặt đồ dùng bằng nút mua lại. Nhanh cho tới khi ba chai chất tẩy tới thay vì một vì người bán đổi quy cách dù ảnh quen. Tôi thử một tuần mở trang sản phẩm mỗi lần mua, tưởng tiết kiệm nhờ tìm giá thấp. Khoản tiết kiệm lớn nhất lại là phát hiện trong tủ còn chai chưa mở. Có tối chọn bột giặt quá lâu nên tôi không bỏ hẳn nút tắt. Tôi ghi danh sách trong cửa tủ; món có tên thì kiểm tra số lượng và đơn giá trước khi đặt. Giá mỗi chai thấp vẫn có thể bất tiện nếu gói lớn chiếm hết kệ. Quy tắc hữu ích vì dừng thói quen đúng lúc cần quyết; nếu mỗi lần mua đều tốn cả chiều thì khó duy trì."
      }
    ],
    "questions": [
      {
        "stem": "Why did three bottles arrive unexpectedly?",
        "options": [
          "The pack size had changed.",
          "The speaker pressed the button three times.",
          "A neighbour added an order.",
          "The first order had been delayed."
        ],
        "answer": 0,
        "explainVi": "Người bán đổi số chai trong gói dù ảnh quen thuộc.",
        "qNum": 26
      },
      {
        "stem": "What produced the biggest saving during the experiment?",
        "options": [
          "A lower delivery charge",
          "A new brand",
          "A refund for powder",
          "Discovering unused stock at home"
        ],
        "answer": 3,
        "explainVi": "Thấy chai chưa mở trong tủ nên không cần mua.",
        "qNum": 27
      },
      {
        "stem": "Why keep using the shortcut occasionally?",
        "options": [
          "The shop removed its normal checkout.",
          "The product pages lacked prices.",
          "Detailed searching could take excessive time.",
          "The cupboard list was always empty."
        ],
        "answer": 2,
        "explainVi": "Một tối chọn bột giặt lâu hơn mức muốn duy trì.",
        "qNum": 28
      },
      {
        "stem": "Which cost of a large pack concerns the speaker beyond price?",
        "options": [
          "An extra refund form",
          "A different cleaning smell",
          "The storage space it needs",
          "The colour of the label"
        ],
        "answer": 2,
        "explainVi": "Gói lớn chiếm mất kệ duy nhất.",
        "qNum": 29
      },
      {
        "stem": "What makes the speaker's final rule sustainable?",
        "options": [
          "It focuses attention at the relevant decision.",
          "It bans repeat purchases.",
          "It requires an afternoon for each order.",
          "It always selects the smallest pack."
        ],
        "answer": 0,
        "explainVi": "Quy tắc chỉ chặn thói quen lúc cần cân nhắc nên dễ duy trì.",
        "qNum": 30
      }
    ]
  },
  {
    "part": 2,
    "id": "b2-05-extra8",
    "title": "When a product video ends",
    "lines": [
      {
        "speaker": "Editor",
        "en": "In our first video about a folding shopping trolley, we showed a colleague opening it with one hand. The clip lasted four seconds and looked wonderful. A reader asked us to film what happened before those four seconds. It turned out my colleague had loosened a strap with his other hand while waiting for the camera. He hadn't meant to mislead anyone. He simply thought the demonstration began when the wheels touched the floor. We filmed again, starting with the trolley exactly as it came out of the box. The new video was longer, so we added short headings to help people find the part they wanted. We also showed it going over the ordinary step outside our office. One viewer asked whether that proved it would climb the high steps to her flat. We could give her the height of our step, but not a promise about hers. The most useful comment after the second video came from someone who decided to buy a different model for his mother. He had seen enough to realise she would struggle with the strap. Our job in a demonstration is to make that decision possible too.",
        "vi": "Trong video đầu về xe kéo đi chợ gấp được, đồng nghiệp mở bằng một tay trong bốn giây. Độc giả yêu cầu quay cả phần trước đó. Hóa ra lúc chờ máy anh dùng tay kia nới dây; anh không cố đánh lừa mà nghĩ màn trình diễn bắt đầu khi bánh chạm đất. Chúng tôi quay lại từ lúc xe vừa ra khỏi hộp. Video dài hơn nên thêm tiêu đề ngắn giúp tìm đoạn. Chúng tôi quay xe qua bậc cửa văn phòng. Một người hỏi liệu xe có vượt bậc cao nhà mình không. Chúng tôi cho biết chiều cao bậc đã thử chứ không hứa được về bậc nhà cô. Một người khác quyết định mua mẫu khác cho mẹ vì thấy bà sẽ khó tháo dây. Giúp đưa ra quyết định như vậy cũng là nhiệm vụ của video."
      }
    ],
    "questions": [
      {
        "stem": "What prompted the editor to reconsider the original clip?",
        "options": [
          "A complaint about its sound",
          "The wheels broke",
          "The model was discontinued",
          "A request to see the preceding action"
        ],
        "answer": 3,
        "explainVi": "Độc giả hỏi trước bốn giây đã có thao tác gì.",
        "qNum": 31
      },
      {
        "stem": "Why had the colleague omitted the strap movement?",
        "options": [
          "He had no strap to show.",
          "He was told to use two hands.",
          "He saw it as preparation outside the demonstration.",
          "He wanted to shorten the headings."
        ],
        "answer": 2,
        "explainVi": "Anh nghĩ màn trình diễn chỉ bắt đầu khi bánh xe chạm sàn.",
        "qNum": 32
      },
      {
        "stem": "What was the purpose of the short headings?",
        "options": [
          "To replace the measurements",
          "To advertise several models",
          "To hide the new preparation stage",
          "To navigate the longer demonstration"
        ],
        "answer": 3,
        "explainVi": "Video dài nên tiêu đề giúp tìm đoạn cần xem.",
        "qNum": 33
      },
      {
        "stem": "How could the editor responsibly answer the question about high steps?",
        "options": [
          "State the height actually tested",
          "Recommend removing its wheels",
          "Quote the price of a larger model",
          "Guarantee the trolley would climb them"
        ],
        "answer": 0,
        "explainVi": "Chỉ biết kích thước bậc văn phòng đã thử, không thể đảm bảo bậc khác.",
        "qNum": 34
      },
      {
        "stem": "Why value the comment from someone buying another model?",
        "options": [
          "It proved the first trolley was broken.",
          "It generated a sale for the editor.",
          "The buyer offered to film his mother.",
          "The demonstration enabled an informed choice."
        ],
        "answer": 3,
        "explainVi": "Người xem nhận ra mẹ sẽ khó mở dây nên chọn phù hợp hơn.",
        "qNum": 35
      }
    ]
  }
];
  for (const {part, ...recording} of recordings) exam.listening[part].recordings.push(recording);
  exam.listening.forEach((p,i)=>{ p.partLabel = ["Part 1 • Thông báo ngắn","Part 2 • Hội thoại","Part 3 • Bài nói"][i]; });
  exam.reading = [exam.reading, ...[
  {
    "title": "The picture on the parcel",
    "topicVi": "Hình ảnh sản phẩm và kỳ vọng",
    "wordCount": 530,
    "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"b2-05-r0p1\">When Dara began selling handmade bowls online, she photographed each one beside a lemon. She liked the yellow against the blue glaze, and the fruit gave shoppers a rough idea of size. Her first customers were friends who had seen the bowls in her kitchen. They ordered without asking many questions. Then a food writer shared a photograph and orders came from people Dara had never met. A customer sent back a bowl with a polite note saying that it was lovely but much smaller than she had imagined. Dara's first reaction was surprise. The exact measurements had always been printed below the picture.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"b2-05-r0p2\">She asked her brother to place a practice order while she watched. On his phone, the picture occupied almost the entire screen. Underneath were the price and a bright button for adding the bowl to a basket. To see the measurements he had to open a small heading marked details. He admitted that he would normally have pressed the button first. The information was available, as Dara had believed, but a person moving through the shop in the expected way might never meet it. She put the width next to the price and photographed the bowl with a spoon inside it.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"b2-05-r0p3\">That solved one difficulty and created another. Several customers wrote to ask whether the spoon came with the bowl. A notice that said accessories excluded sounded unfriendly to Dara, especially because the spoon in the picture belonged to her mother. She tried a photograph showing two hands holding the bowl. This gave a useful impression of scale, but it made tiny variations in the clay hard to see. In the end she used two photographs for different jobs: the first showed how the bowl sat in a person's hands and the second showed the surface in daylight, with nothing beside it.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"b2-05-r0p4\">A photographer offered to remove a dark spot near the rim of one bowl. Dara declined because that particular spot would be present when the customer opened the parcel. However, she accepted his offer to correct a green colour in the photograph caused by light from a nearby curtain. Leaving that colour in place would actually give a less accurate impression of the blue glaze. The difference mattered to her. She was willing to change a photograph when the camera had introduced a feature, but not when a feature belonged to the object the customer would receive.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"b2-05-r0p5\">After the changes the number of visits to the shop rose slightly. More interesting to Dara were the messages that arrived before customers paid. People asked whether a smaller bowl would fit inside a larger one, or whether the rough base might mark a polished table. These were questions about using the bowls, rather than questions about what was in the photograph. A few people decided against buying after receiving an answer. Dara regarded those lost sales as useful too. Packing and posting a bowl took time and materials, and a bowl that came back could break on its second journey. Helping someone choose a different product before paying could therefore be a better result for the workshop than sending out a parcel that nobody really wanted.</mark></p>",
    "questions": [
      {
        "stem": "What practical role did the lemon serve?",
        "options": [
          "It suggested the bowl's size.",
          "It identified the flavour.",
          "It hid a dark spot.",
          "It indicated a discount."
        ],
        "answer": 0,
        "explainVi": "Quả chanh cho người xem một vật để ước lượng kích thước.",
        "id": "b2-05-q11",
        "qNum": 11,
        "type": "Detail",
        "evidenceId": "b2-05-r0p1"
      },
      {
        "stem": "Why had early customers needed fewer questions?",
        "options": [
          "They received larger bowls.",
          "They ordered only as gifts.",
          "They already knew the products in person.",
          "They had written the descriptions."
        ],
        "answer": 2,
        "explainVi": "Bạn bè từng thấy bát trong bếp Dara nên đã biết đặc điểm thực.",
        "id": "b2-05-q12",
        "qNum": 12,
        "type": "Inference",
        "evidenceId": "b2-05-r0p1"
      },
      {
        "stem": "What did the practice order reveal?",
        "options": [
          "The details heading lacked any text.",
          "The checkout button failed.",
          "The phone showed the wrong price.",
          "Measurements were easy to miss on the buying path."
        ],
        "answer": 3,
        "explainVi": "Nút mua hiện trước còn kích thước nằm trong mục phải mở.",
        "id": "b2-05-q13",
        "qNum": 13,
        "type": "Evidence",
        "evidenceId": "b2-05-r0p2"
      },
      {
        "stem": "Where did Dara move the width information?",
        "options": [
          "Beside the price",
          "Below the checkout receipt",
          "Inside a photograph caption only",
          "Onto the packaging"
        ],
        "answer": 0,
        "explainVi": "Dara đặt chiều rộng cạnh giá.",
        "id": "b2-05-q14",
        "qNum": 14,
        "type": "Detail",
        "evidenceId": "b2-05-r0p2"
      },
      {
        "stem": "What unintended message did the spoon convey?",
        "options": [
          "It suggested that the bowl was broken.",
          "It showed the clay was too rough.",
          "It might be part of the purchase.",
          "It identified the photographer."
        ],
        "answer": 2,
        "explainVi": "Khách hỏi thìa có đi kèm bát hay không.",
        "id": "b2-05-q15",
        "qNum": 15,
        "type": "Inference",
        "evidenceId": "b2-05-r0p3"
      },
      {
        "stem": "Why use a separate daylight photograph?",
        "options": [
          "To reveal surface detail clearly",
          "To hide the base of the bowl",
          "To show how to hold a spoon",
          "To compare different lemon sizes"
        ],
        "answer": 0,
        "explainVi": "Ảnh cầm tay khó thấy biến thể nhỏ nên có ảnh riêng chụp bề mặt ban ngày.",
        "id": "b2-05-q16",
        "qNum": 16,
        "type": "Purpose",
        "evidenceId": "b2-05-r0p3"
      },
      {
        "stem": "Which edit did Dara consider acceptable?",
        "options": [
          "Enlarging the bowl in someone's hands",
          "Erasing a genuine spot on the rim",
          "Removing a colour cast caused by a curtain",
          "Smoothing the clay customers would touch"
        ],
        "answer": 2,
        "explainVi": "Sắc xanh lục do ánh sáng rèm gây ra chứ không thuộc sản phẩm.",
        "id": "b2-05-q17",
        "qNum": 17,
        "type": "Distinction",
        "evidenceId": "b2-05-r0p4"
      },
      {
        "stem": "What does “that particular spot” refer to?",
        "options": [
          "The curtain's reflection",
          "A damaged parcel",
          "A mark on the phone screen",
          "A real mark near the bowl's edge"
        ],
        "answer": 3,
        "explainVi": "Đốm tối nằm thật gần miệng bát và khách sẽ thấy khi mở hàng.",
        "id": "b2-05-q18",
        "qNum": 18,
        "type": "Reference",
        "evidenceId": "b2-05-r0p4"
      },
      {
        "stem": "What suggested customers better understood the photographs?",
        "options": [
          "Fewer people visited the shop.",
          "Everyone ordered the same size.",
          "All customers stopped asking questions.",
          "Questions shifted towards practical use."
        ],
        "answer": 3,
        "explainVi": "Khách hỏi xếp bát và đáy bát có làm xước bàn thay vì hỏi trong ảnh có gì.",
        "id": "b2-05-q19",
        "qNum": 19,
        "type": "Evidence",
        "evidenceId": "b2-05-r0p5"
      },
      {
        "stem": "Why could discouraging a purchase benefit Dara?",
        "options": [
          "It increased the price of clay.",
          "It guaranteed a larger future order.",
          "It avoided unnecessary shipping and possible damage.",
          "It let her remove measurements."
        ],
        "answer": 2,
        "explainVi": "Một đơn không phù hợp tốn công gửi trả và bát có thể vỡ.",
        "id": "b2-05-q20",
        "qNum": 20,
        "type": "Inference",
        "evidenceId": "b2-05-r0p5"
      }
    ]
  },
  {
    "title": "One star for the staircase",
    "topicVi": "Đọc nhận xét trực tuyến",
    "wordCount": 511,
    "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"b2-05-r1p1\">When Inez began looking online for a room for her aunt, she sorted the results by their average star rating. Her aunt wanted a quiet place near a station and could manage a short flight of stairs, but not a steep climb carrying a suitcase. The first guesthouse on the list had nearly perfect marks. Photograph after photograph showed a sunny breakfast room. Only after opening the map did Inez notice the narrow road running uphill from the station. The guests who praised the excellent parking had probably approached the building from a different direction. Their reviews might be perfectly sincere without answering her aunt's question.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"b2-05-r1p2\">Another house had a much lower score because a guest had given it one star for a noisy staircase. The visitor explained that the wood creaked each time someone came down to breakfast. This sounded unpromising until Inez saw a reply from the owner. The noisy stairs were in the main building; a ground-floor room with its own entrance stood at the back. The reply did not make the original complaint untrue. It supplied a detail that helped her decide whether the complaint applied to the room she was considering. She wrote to ask whether the separate room was available on the relevant dates.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"b2-05-r1p3\">While waiting, Inez examined the dates of the other reviews. A series of complaints about cold showers ended abruptly in the spring. The owner had posted a photograph of a new boiler, but a photograph alone could not show whether it worked well. More recent guests mentioned hot water even when describing other problems, which gave her greater confidence about that particular issue. By contrast, comments about noise from the road appeared in every season. A thick curtain in a new photograph might improve the look of the window without doing much about the sound outside.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"b2-05-r1p4\">A friend suggested reading only reviews marked as coming from confirmed guests. Inez agreed that this reduced one uncertainty: those writers had actually booked through the website. It did not tell her whether a writer had travelled alone, carried heavy luggage or slept lightly. Nor did it make a brief opinion as informative as a detailed account. A guest who wrote simply that the location was perfect could mean that there was a lively café next door or that the nearest house was half a field away. Inez started highlighting descriptions of events and places rather than expressions of approval.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"b2-05-r1p5\">The owner eventually replied that the ground-floor room was free but that the path to its entrance crossed loose gravel. On a map the distance from the street looked tiny. For somebody pulling a suitcase with small wheels, the surface mattered more than the distance. Inez booked a different house after asking the same question there. She still read the star averages when she searched for rooms for herself. They were a convenient place to begin a long list. What she stopped doing was treating a number summarising other people's stays as a decision about a journey that one particular person had yet to make.</mark></p>",
    "questions": [
      {
        "stem": "Why might praise for parking have little value for the aunt?",
        "options": [
          "Drivers may arrive by a different approach.",
          "The parking area was permanently closed.",
          "Her aunt wanted to rent a car.",
          "Those reviews were written by the owner."
        ],
        "answer": 0,
        "explainVi": "Tài xế có thể không trải qua đoạn dốc từ ga.",
        "id": "b2-05-q21",
        "qNum": 21,
        "type": "Inference",
        "evidenceId": "b2-05-r1p1"
      },
      {
        "stem": "What initially put the first guesthouse at the top?",
        "options": [
          "Its average star score",
          "Distance on foot",
          "The breakfast price",
          "A reply from a recent visitor"
        ],
        "answer": 0,
        "explainVi": "Inez sắp xếp theo điểm sao trung bình.",
        "id": "b2-05-q22",
        "qNum": 22,
        "type": "Detail",
        "evidenceId": "b2-05-r1p1"
      },
      {
        "stem": "What made the owner's reply useful?",
        "options": [
          "It proved the stairs were silent.",
          "It removed the low rating.",
          "It promised every guest a discount.",
          "It identified which accommodation the noise affected."
        ],
        "answer": 3,
        "explainVi": "Lời đáp nói cầu thang ồn ở tòa chính, phòng sau có lối riêng.",
        "id": "b2-05-q23",
        "qNum": 23,
        "type": "Inference",
        "evidenceId": "b2-05-r1p2"
      },
      {
        "stem": "What does “applied to” mean in the discussion of the complaint?",
        "options": [
          "Was submitted by",
          "Was paid for",
          "Was relevant to",
          "Was copied from"
        ],
        "answer": 2,
        "explainVi": "Inez xét phản ánh có liên quan phòng mình cân nhắc hay không.",
        "id": "b2-05-q24",
        "qNum": 24,
        "type": "Vocabulary",
        "evidenceId": "b2-05-r1p2"
      },
      {
        "stem": "Which evidence strengthened confidence about hot water?",
        "options": [
          "The house received more winter visitors.",
          "The owner photographed a curtain.",
          "Subsequent guests mentioned it independently.",
          "An old complaint was erased."
        ],
        "answer": 2,
        "explainVi": "Người ở sau đó nhắc có nước nóng dù đang phản ánh việc khác.",
        "id": "b2-05-q25",
        "qNum": 25,
        "type": "Evidence",
        "evidenceId": "b2-05-r1p3"
      },
      {
        "stem": "Which difficulty seemed to persist over time?",
        "options": [
          "Poor parking",
          "Lack of a boiler",
          "Broken suitcases",
          "Traffic noise"
        ],
        "answer": 3,
        "explainVi": "Nhận xét về tiếng xe xuất hiện mọi mùa.",
        "id": "b2-05-q26",
        "qNum": 26,
        "type": "Contrast",
        "evidenceId": "b2-05-r1p3"
      },
      {
        "stem": "What does confirmed-guest status establish here?",
        "options": [
          "That a booking was made through the site",
          "That the review includes details",
          "That a reviewer carried luggage",
          "That the guest stayed in the rear room"
        ],
        "answer": 0,
        "explainVi": "Nhãn xác nhận việc đặt qua trang, không xác nhận sở thích hay hoàn cảnh.",
        "id": "b2-05-q27",
        "qNum": 27,
        "type": "Detail",
        "evidenceId": "b2-05-r1p4"
      },
      {
        "stem": "Why contrast a lively café with an isolated house?",
        "options": [
          "To recommend a quieter café",
          "To describe the same view in winter",
          "To show that both were unavailable",
          "To show how vague praise can conceal opposite preferences"
        ],
        "answer": 3,
        "explainVi": "Địa điểm “hoàn hảo” có thể đông vui hoặc hẻo lánh tùy người.",
        "id": "b2-05-q28",
        "qNum": 28,
        "type": "Purpose",
        "evidenceId": "b2-05-r1p4"
      },
      {
        "stem": "What finally counted against the separate room?",
        "options": [
          "The dates were unavailable.",
          "Its entrance was upstairs.",
          "The gravel could hinder rolling luggage.",
          "The station was in another town."
        ],
        "answer": 2,
        "explainVi": "Đường sỏi ngắn nhưng gây khó cho vali bánh nhỏ.",
        "id": "b2-05-q29",
        "qNum": 29,
        "type": "Cause",
        "evidenceId": "b2-05-r1p5"
      },
      {
        "stem": "How does Inez now regard average ratings?",
        "options": [
          "As a starting point for further checks",
          "As proof of accessibility",
          "As meaningful only to drivers",
          "As figures to ignore entirely"
        ],
        "answer": 0,
        "explainVi": "Cô vẫn dùng điểm để bắt đầu tìm kiếm rồi xét nhu cầu cụ thể.",
        "id": "b2-05-q30",
        "qNum": 30,
        "type": "Attitude",
        "evidenceId": "b2-05-r1p5"
      }
    ]
  },
  {
    "title": "The last copy in the basket",
    "topicVi": "Giỏ hàng và sách đã qua sử dụng",
    "wordCount": 533,
    "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"b2-05-r2p1\">At Finch Books there was often only one copy of a title. A small red notebook on the counter recorded which books customers had asked the owner to keep for them until Saturday. When the shop began selling online, the designer tried to reproduce this familiar arrangement. Putting a book in an online basket would reserve it immediately, even before a customer paid. The owner liked the idea because it sounded like the personal service he offered in the shop. On the first rainy Sunday, however, the website appeared to sell out almost completely, although the payment record showed very few sales.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"b2-05-r2p2\">Watching a friend browse helped the owner understand the puzzle. She put seven books in her basket while comparing editions, then made tea and forgot about them until evening. In a physical shop she would not have asked a bookseller to write down seven titles merely because their covers looked interesting. Online, the basket was the only obvious place to set them aside while she continued looking. What the shop understood as a promise to buy, the customer used as a temporary shelf. Neither interpretation was unreasonable, but the difference prevented other readers from ordering books that were still sitting unsold in the stockroom.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"b2-05-r2p3\">The designer proposed clearing every basket after five minutes. This would quickly return abandoned books to sale. It would also make life difficult for shoppers who needed time to check a publication date or enter an address. One regular customer said he often telephoned his sister before choosing a present. A short timer would push him to buy before he knew whether she already owned the book. The owner was particularly concerned that such hurried purchases might increase returns. Posting a single used book twice could cost more than the profit on selling it in the first place.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"b2-05-r2p4\">Instead they gave the website two separate controls. A reader could save any number of titles to a reading list. A note explained that other people could still buy those books. When a customer was ready to pay, a second control held one particular copy for fifteen minutes. The page showed the remaining time and offered a way to release the book immediately if the customer changed their mind. Staff continued to use the red notebook for telephone requests. At the moment of accepting such a request, however, they marked that copy as reserved in the online stock record as well.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"b2-05-r2p5\">The first week with the new controls produced fewer items in baskets. Someone looking only at that figure might have concluded that customers had lost interest in the shop. Yet more customers completed payments, and fewer wrote to complain that a book appeared available until the last stage of buying it. Some saved titles stayed on reading lists long after their copies had sold. The owner initially wanted to remove these automatically, but a customer explained that a sold title was still a useful reminder to look for another edition. The owner left the titles in place and added an honest label showing that this particular copy had gone. A list could continue to be useful even after it had stopped being a route to an immediate sale.</mark></p>",
    "questions": [
      {
        "stem": "What caused a copy to be reserved in the site's first version?",
        "options": [
          "Adding a delivery address",
          "Sending an email",
          "Completing payment",
          "Putting it in a basket"
        ],
        "answer": 3,
        "explainVi": "Thiết kế đầu giữ sách ngay khi thêm vào giỏ.",
        "id": "b2-05-q31",
        "qNum": 31,
        "type": "Detail",
        "evidenceId": "b2-05-r2p1"
      },
      {
        "stem": "Which pair of observations suggested a problem?",
        "options": [
          "Rain fell while parcels were sent.",
          "The notebook was red and sales were online.",
          "Little stock appeared available despite few payments.",
          "Customers asked about different editions."
        ],
        "answer": 2,
        "explainVi": "Trang gần hết hàng nhưng số thanh toán rất ít.",
        "id": "b2-05-q32",
        "qNum": 32,
        "type": "Inference",
        "evidenceId": "b2-05-r2p1"
      },
      {
        "stem": "How did the friend use her basket?",
        "options": [
          "As a place to compare possibilities",
          "To promise seven purchases",
          "To record books already delivered",
          "To request a telephone callback"
        ],
        "answer": 0,
        "explainVi": "Cô giữ tạm bảy cuốn để so các ấn bản.",
        "id": "b2-05-q33",
        "qNum": 33,
        "type": "Contrast",
        "evidenceId": "b2-05-r2p2"
      },
      {
        "stem": "What does “the difference” refer to?",
        "options": [
          "Different meanings attached to placing a book in a basket",
          "Weekday and weekend opening",
          "Shelves and stockroom space",
          "Hardback and paperback prices"
        ],
        "answer": 0,
        "explainVi": "Cửa hàng hiểu là hứa mua còn khách coi là chỗ đặt tạm.",
        "id": "b2-05-q34",
        "qNum": 34,
        "type": "Reference",
        "evidenceId": "b2-05-r2p2"
      },
      {
        "stem": "Why might a five-minute timer lead to returns?",
        "options": [
          "The shop would post duplicate copies.",
          "The address field would disappear after payment.",
          "Shoppers might decide before checking a gift's suitability.",
          "The timer would change the price."
        ],
        "answer": 2,
        "explainVi": "Khách có thể mua vội trước khi hỏi người nhận đã có sách chưa.",
        "id": "b2-05-q35",
        "qNum": 35,
        "type": "Inference",
        "evidenceId": "b2-05-r2p3"
      },
      {
        "stem": "What made returns particularly unattractive here?",
        "options": [
          "The designer charged for every basket.",
          "No customer could print a label.",
          "Sisters were not allowed to return gifts.",
          "Repeated postage could exceed the sale profit."
        ],
        "answer": 3,
        "explainVi": "Chi phí gửi hai lần có thể lớn hơn lãi bán sách cũ.",
        "id": "b2-05-q36",
        "qNum": 36,
        "type": "Detail",
        "evidenceId": "b2-05-r2p3"
      },
      {
        "stem": "What happens when a title is saved to the reading list?",
        "options": [
          "Its price is fixed for fifteen minutes.",
          "Another reader may still buy the copy.",
          "Staff enter it in the red notebook.",
          "The timer starts at once."
        ],
        "answer": 1,
        "explainVi": "Lưu vào danh sách không giữ quyền mua cho riêng ai.",
        "id": "b2-05-q37",
        "qNum": 37,
        "type": "Distinction",
        "evidenceId": "b2-05-r2p4"
      },
      {
        "stem": "How did staff prevent a telephone reservation from conflicting with an online sale?",
        "options": [
          "They stopped taking calls.",
          "They removed the notebook.",
          "They delayed every online order.",
          "They updated the online stock status immediately."
        ],
        "answer": 3,
        "explainVi": "Khi nhận giữ qua điện thoại, nhân viên đánh dấu bản đó trên hệ thống.",
        "id": "b2-05-q38",
        "qNum": 38,
        "type": "Detail",
        "evidenceId": "b2-05-r2p4"
      },
      {
        "stem": "What suggested the new controls helped buyers?",
        "options": [
          "Reading lists contained only unsold books.",
          "More payments went through and availability complaints declined.",
          "Every basket contained more items.",
          "Telephone requests disappeared."
        ],
        "answer": 1,
        "explainVi": "Thanh toán hoàn tất tăng, khiếu nại mất hàng ở bước cuối giảm.",
        "id": "b2-05-q39",
        "qNum": 39,
        "type": "Evidence",
        "evidenceId": "b2-05-r2p5"
      },
      {
        "stem": "Why keep a sold title on a reading list?",
        "options": [
          "To remind a reader what to look for later",
          "To promise another edition at the old price",
          "To hold the same copy indefinitely",
          "To count it as another completed purchase"
        ],
        "answer": 0,
        "explainVi": "Dù bản này bán rồi, tên sách vẫn giúp người đọc tìm ấn bản khác.",
        "id": "b2-05-q40",
        "qNum": 40,
        "type": "Inference",
        "evidenceId": "b2-05-r2p5"
      }
    ]
  }
]];
}
