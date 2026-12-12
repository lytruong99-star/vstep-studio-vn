/* ==========================================================================
   VSTEP B2 PRACTICE EXAMS (Part A: Đề B2-01, B2-02, B2-03)
   Bám sát 100% Đề cương thi VSTEP Bậc 4 (6.0–8.0) — Quyết định 729/QĐ-BGDĐT
   Mỗi đề gồm đủ 4 kỹ năng: Nghe (3 phần • 12 câu), Đọc (10 câu + dẫn chứng),
   Viết (Task 1 Thư + Task 2 Luận), Nói (Part 1, Part 2 giải pháp, Part 3 Mind-map)
   ========================================================================== */

window.VSTEP_EXAMS_B2 = [
  // =========================================================================
  // ĐỀ B2-01: Giáo dục Đại học, Không gian Thư viện Số & Học tập Kết hợp
  // =========================================================================
  {
    id: 'b2-01',
    code: 'Đề B2-01',
    level: 'B2',
    targetBand: '6.0 – 7.5 (Bậc 4)',
    title: 'Giáo dục Đại học, Thư viện Cộng đồng & Học tập Kết hợp',
    themeVi: 'Giáo dục & Đời sống Sinh viên',
    syllabusNotesVi: [
      'Nghe hiểu B2: Bắt chi tiết đổi lịch/địa điểm (Part 1), hiểu mục đích trao đổi học vụ (Part 2) và nắm ý chính + nguyên nhân trong bài thuyết trình (Part 3).',
      'Đọc hiểu B2: Xử lý 5 dạng câu hỏi chuẩn đề cương (Main Idea, Detail, EXCEPT, Vocab-in-Context, Reference & Inference) trên văn bản ~460 từ.',
      'Viết & Nói B2: Thư thân mật tự nhiên (≥120 từ) + Luận quan điểm rõ ràng 4 đoạn (≥250 từ); Nói trôi chảy 3 phần có lý do và ví dụ cụ thể.'
    ],
    listening: [
      {
        partLabel: 'Part 1 • Thông báo ngắn (Câu 1–3)',
        recordings: [
          {
            id: 'b201-l1',
            title: 'Announcement 1 — Lịch đăng ký học phần bổ sung',
            lines: [
              {
                speaker: 'Officer',
                en: 'Attention undergraduate students. The online add-drop period for autumn electives was initially set to close this Wednesday at 5:00 p.m. Because the registration server underwent emergency maintenance last night, the Registrar’s Office has extended the deadline by forty-eight hours until Friday at 5:00 p.m. Paper forms will not be accepted unless a prerequisite override signature is required.',
                vi: 'Lưu ý sinh viên hệ đại học. Thời hạn đăng ký/hủy học phần tự chọn mùa thu ban đầu chốt vào 17:00 thứ Tư tuần này. Do máy chủ đăng ký phải bảo trì khẩn cấp tối qua, Phòng Đào tạo gia hạn thêm 48 giờ tới 17:00 thứ Sáu. Đơn giấy sẽ không được tiếp nhận trừ trường hợp cần chữ ký duyệt miễn học phần tiên quyết.'
              }
            ],
            questions: [
              {
                qNum: 1,
                stem: 'When is the revised deadline for online course changes?',
                options: ['Wednesday at 5:00 p.m.', 'Thursday at 5:00 p.m.', 'Friday at 5:00 p.m.', 'Monday morning'],
                answer: 2,
                explainVi: 'Bẫy đầu câu là Wednesday 5:00 p.m.; câu sau nêu rõ gia hạn thêm 48 giờ đến Friday at 5:00 p.m.'
              }
            ]
          },
          {
            id: 'b201-l2',
            title: 'Announcement 2 — Xe buýt tham quan Bảo tàng Lịch sử',
            lines: [
              {
                speaker: 'Guide',
                en: 'Students joining tomorrow’s field trip to the National History Museum should gather beside the Science Building fountain at 7:45 a.m. Please note that the museum cafeteria is closed for renovation, so bring a refillable water bottle and a light packed lunch. Entrance tickets are already covered by your student activity fee.',
                vi: 'Sinh viên tham gia chuyến thực tế Bảo tàng Lịch sử Quốc gia ngày mai tập trung cạnh đài phun nước Tòa nhà Khoa học lúc 7:45 sáng. Xin lưu ý căng tin bảo tàng đang đóng cửa sửa chữa nên hãy mang theo bình nước cá nhân và bữa trưa nhẹ. Vé vào cổng đã nằm trong lệ phí hoạt động sinh viên.'
              }
            ],
            questions: [
              {
                qNum: 2,
                stem: 'What are students advised to bring on the field trip?',
                options: ['Extra cash for museum entry tickets', 'Their own lunch and a water bottle', 'A printed map of the Science Building', 'Formal academic uniforms'],
                answer: 1,
                explainVi: 'Căng tin bảo tàng đang đóng cửa sửa chữa ("closed for renovation"), nên sinh viên được dặn mang bình nước và bữa trưa nhẹ.'
              }
            ]
          },
          {
            id: 'b201-l3',
            title: 'Announcement 3 — Lịch bảo trì phòng máy thực hành',
            lines: [
              {
                speaker: 'Technician',
                en: 'Computer Lab B on the second floor will close at 2:00 p.m. today for statistical software installation. Students needing workstations to complete data assignments may use Media Lab D on the fourth floor, which will stay open until 10:00 p.m. tonight.',
                vi: 'Phòng máy B ở tầng hai sẽ đóng cửa lúc 14:00 hôm nay để cài đặt phần mềm thống kê. Sinh viên cần máy tính hoàn thành bài tập dữ liệu có thể sử dụng Phòng Media D ở tầng bốn, mở cửa tới 22:00 tối nay.'
              }
            ],
            questions: [
              {
                qNum: 3,
                stem: 'Where should students go to use computers after 2:00 p.m. today?',
                options: ['Computer Lab B on the second floor', 'The main library basement', 'Media Lab D on the fourth floor', 'The Registrar’s Office'],
                answer: 2,
                explainVi: 'Phòng Lab B đóng cửa lúc 14:00, sinh viên được hướng dẫn chuyển sang Media Lab D ở tầng 4.'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 2 • Hội thoại mở rộng (Câu 4–7)',
        recordings: [
          {
            id: 'b201-l4',
            title: 'Conversation — Lên kế hoạch Câu lạc bộ Tiếng Anh Học thuật',
            lines: [
              {
                speaker: 'Woman',
                en: 'Hi Nam, have you checked the sign-up sheet for our English Speaking Club this semester? Almost eighty freshmen registered, which is double last year’s turnout.',
                vi: 'Chào Nam, cậu đã xem danh sách đăng ký Câu lạc bộ Nói tiếng Anh học kỳ này chưa? Gần 80 tân sinh viên đăng ký, gấp đôi năm ngoái luôn.'
              },
              {
                speaker: 'Man',
                en: 'That’s encouraging, though our usual seminar room only seats thirty-five people comfortably. If we squeeze everyone into one big hall, shy beginners won’t dare speak up.',
                vi: 'Tin mừng đấy, nhưng phòng hội thảo quen thuộc của tụi mình chỉ ngồi thoải mái được 35 người. Nếu nhồi tất cả vào một hội trường lớn, các bạn mới còn rụt rè sẽ không dám mở lời.'
              },
              {
                speaker: 'Woman',
                en: 'Good point. What if we divide members into two weekly sessions—say, a foundational conversation group on Tuesdays and an exam-debate group on Thursdays?',
                vi: 'Đúng lý lắm. Hay mình chia thành hai buổi mỗi tuần—ví dụ nhóm giao tiếp nền tảng vào thứ Ba và nhóm tranh biện luyện thi vào thứ Năm?'
              },
              {
                speaker: 'Man',
                en: 'Splitting by level solves both room size and confidence! We’ll just need two more senior volunteers to help moderate small discussion tables. I’ll ask my classmates in the linguistics department this afternoon.',
                vi: 'Chia theo trình độ giải quyết được cả diện tích phòng lẫn tâm lý tự tin! Mình chỉ cần thêm hai anh chị tình nguyện viên năm trên điều phối các bàn thảo luận nhỏ. Chiều nay mình sẽ hỏi các bạn cùng khoa Ngôn ngữ học.'
              }
            ],
            questions: [
              {
                qNum: 4,
                stem: 'Why is Nam concerned about holding one large meeting for all eighty freshmen?',
                options: [
                  'The university charges extra fees for large auditoriums',
                  'Less confident beginners may hesitate to practice speaking',
                  'Senior students refuse to attend Tuesday meetings',
                  'There are not enough printed handouts for everyone'
                ],
                answer: 1,
                explainVi: 'Nam lo ngại nếu dồn hết vào hội trường lớn, "shy beginners won’t dare speak up" (người mới rụt rè sẽ không dám nói).'
              },
              {
                qNum: 5,
                stem: 'What solution does the woman propose?',
                options: [
                  'Capping club membership at thirty-five students',
                  'Moving all speaking meetings online via video chat',
                  'Running two separate weekly sessions grouped by skill focus',
                  'Canceling the debate activities until next semester'
                ],
                answer: 2,
                explainVi: 'Bạn nữ đề xuất chia làm 2 buổi/tuần theo trình độ: giao tiếp nền tảng (Thứ Ba) và tranh biện luyện thi (Thứ Năm).'
              },
              {
                qNum: 6,
                stem: 'What additional support do the organizers need for the new plan?',
                options: [
                  'Two senior volunteers to guide small-group tables',
                  'A portable microphone system from the student union',
                  'Approval from the faculty dean for weekend access',
                  'Funding for refreshments during Thursday debates'
                ],
                answer: 0,
                explainVi: '"We’ll just need two more senior volunteers to help moderate small discussion tables."'
              },
              {
                qNum: 7,
                stem: 'What will Nam do this afternoon?',
                options: [
                  'Book the main auditorium for eighty students',
                  'Contact senior peers in his department to recruit moderators',
                  'Email freshmen to cancel Tuesday sessions',
                  'Prepare grammar worksheets for beginners'
                ],
                answer: 1,
                explainVi: 'Nam nói: "I’ll ask my classmates in the linguistics department this afternoon."'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 3 • Bài nói học thuật (Câu 8–12)',
        recordings: [
          {
            id: 'b201-l5',
            title: 'Talk — Vì sao Ôn tập Ngắt quãng (Spaced Repetition) hiệu quả hơn Học nhồi?',
            lines: [
              {
                speaker: 'Lecturer',
                en: 'Before midterm exams, many university students spend six straight hours highlighting textbooks late at night. Although cramming creates a comforting feeling of familiarity the next morning, cognitive psychology shows that nearly seventy percent of crammed vocabulary vanishes within a week.',
                vi: 'Trước kỳ thi giữa kỳ, nhiều sinh viên thức khuya 6 tiếng liên tục tô sáng giáo trình. Dù việc học nhồi tạo cảm giác quen mắt dễ chịu vào sáng hôm sau, tâm lý học nhận thức cho thấy gần 70% lượng từ vựng học nhồi biến mất trong vòng một tuần.'
              },
              {
                speaker: 'Lecturer',
                en: 'A far more durable strategy is spaced repetition combined with active retrieval. Instead of rereading a chapter four times in one evening, learners review key concepts after one day, three days, one week, and two weeks—closing the book each time and trying to recall definitions from memory.',
                vi: 'Chiến lược bền vững hơn nhiều là lặp lại ngắt quãng kết hợp gợi nhớ chủ động. Thay vì đọc đi đọc lại một chương bốn lần trong một tối, người học ôn lại khái niệm cốt lõi sau 1 ngày, 3 ngày, 1 tuần và 2 tuần—mỗi lần đều gấp sách lại và tự nhớ lại định nghĩa.'
              },
              {
                speaker: 'Lecturer',
                en: 'Why does waiting until you have almost forgotten work so well? Psychologists call this "desirable difficulty." When your brain works slightly harder to pull an answer back into awareness, it strengthens neural pathways far more robustly than passive rereading ever can.',
                vi: 'Vì sao chờ tới lúc gần quên lại hiệu quả đến vậy? Các nhà tâm lý gọi đó là "độ khó mong muốn". Khi bộ não phải nỗ lực hơn một chút để kéo câu trả lời trở lại ý thức, nó củng cố các đường dẫn thần kinh mạnh mẽ hơn hẳn so với việc đọc lướt thụ động.'
              }
            ],
            questions: [
              {
                qNum: 8,
                stem: 'What is the main topic of the talk?',
                options: [
                  'Why late-night study groups improve exam grades',
                  'How spaced active recall outperforms last-minute cramming',
                  'Why printed textbooks are cheaper than digital flashcards',
                  'How to highlight academic chapters more neatly'
                ],
                answer: 1,
                explainVi: 'Toàn bài so sánh hạn chế của học nhồi (cramming) và giải thích cơ chế vượt trội của ôn tập ngắt quãng + gợi nhớ chủ động.'
              },
              {
                qNum: 9,
                stem: 'According to the lecturer, what happens to most crammed vocabulary within one week?',
                options: [
                  'It transfers permanently into long-term memory',
                  'Roughly seventy percent of it is forgotten',
                  'Students can still write it accurately in essays',
                  'It replaces earlier grammar rules'
                ],
                answer: 1,
                explainVi: '"nearly seventy percent of crammed vocabulary vanishes within a week."'
              },
              {
                qNum: 10,
                stem: 'What should learners do during each spaced review session?',
                options: [
                  'Copy every textbook page word-for-word',
                  'Reread highlighted lines four times in a row',
                  'Close the book and test themselves from memory',
                  'Listen to fast background music while skimming'
                ],
                answer: 2,
                explainVi: '"closing the book each time and trying to recall definitions from memory."'
              },
              {
                qNum: 11,
                stem: 'What does "desirable difficulty" refer to?',
                options: [
                  'Taking exams in noisy lecture halls',
                  'Productive mental effort during recall that deepens memory traces',
                  'Choosing textbooks written in an unfamiliar language',
                  'Studying for six uninterrupted hours before bed'
                ],
                answer: 1,
                explainVi: 'Nỗ lực gợi nhớ vừa sức khi gần quên giúp củng cố kết nối thần kinh bền vững hơn.'
              },
              {
                qNum: 12,
                stem: 'Who is the most likely audience for this talk?',
                options: [
                  'Primary school bus drivers',
                  'University students preparing for exams',
                  'Library construction engineers',
                  'Bookstore retail managers'
                ],
                answer: 1,
                explainVi: 'Bài nói mở đầu bằng "Before midterm exams, many university students..." hướng tới sinh viên ôn thi.'
              }
            ]
          }
        ]
      }
    ],
    reading: {
      title: 'Reinventing the Public Library as a Community Learning Hub',
      topicVi: 'Giáo dục Cộng đồng & Không gian Văn hóa',
      wordCount: 460,
      passageHtml: `
        <p><span class="para-tag">[1]</span> Thirty years ago, technology forecasters predicted that affordable home internet and downloadable e-books would render neighborhood public libraries obsolete. <mark class="ev-mark" data-ev="b201r1">Yet across Europe, North America, and rapidly developing Asian cities, visitor numbers have remained remarkably resilient—largely because libraries quietly reinvented themselves from silent book warehouses into vibrant civic learning hubs.</mark></p>

        <p><span class="para-tag">[2]</span> Today’s renovated municipal libraries still house curated print collections, yet books occupy a smaller fraction of total floor space. <mark class="ev-mark" data-ev="b201r2">Architects now prioritize flexible zones: glass-walled study pods for university project teams, sunlit children’s storytelling corners, and digital media labs equipped with audio microphones, 3D printers, and statistical software.</mark> <mark class="ev-mark" data-ev="b201r3">Crucially, unlike cafés that expect patrons to purchase beverages every hour, libraries remain among the last indoor public spaces where citizens can spend an entire afternoon reading, working, or cooling off without paying a single coin.</mark></p>

        <p><span class="para-tag">[3]</span> Beyond architecture, librarians themselves have expanded <mark class="ev-mark" data-ev="b201r4">their</mark> professional mandate. <mark class="ev-mark" data-ev="b201r5">Rather than merely shelving volumes and stamping due dates, modern librarians host weekly workshops helping senior citizens spot online banking scams, guiding job seekers through resume formatting, and teaching teenagers how to verify news sources.</mark> During exam periods, many city branches extend evening hours until 9:00 p.m. to assist students who lack quiet desks at home—though <mark class="ev-mark" data-ev="b201r6">overnight sleeping inside reading halls remains prohibited for safety reasons</mark>.</p>

        <p><span class="para-tag">[4]</span> This social function proves especially <mark class="ev-mark" data-ev="b201r7">indispensable</mark> during economic downturns or extreme summer heatwaves. <mark class="ev-mark" data-ev="b201r8">In Helsinki’s celebrated Oodi Central Library, for instance, residents can borrow not only novels and sheet music, but also sewing machines, acoustic guitars, and portable air-quality monitors.</mark> Surveys conducted by urban sociologists reveal that frequent library users report stronger neighborhood trust because people of every age and income bracket naturally share tables side by side.</p>

        <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="b201r9">Maintaining such multifaceted services does face funding hurdles, as local councils frequently debate whether digital subscriptions deserve budget priority over building upkeep.</mark> <mark class="ev-mark" data-ev="b201r10">Nevertheless, cities that invest steadily in modern libraries discover an unmatched social return: an inclusive institution that nurtures lifelong learning, bridges digital gaps, and strengthens community belonging.</mark></p>
      `,
      questions: [
        {
          id: 'b201r1', qNum: 1, type: 'Main Idea',
          stem: 'Why did public libraries survive despite predictions that the internet would replace them?',
          options: [
            'E-books became more expensive than hardcover novels',
            'They transformed from quiet book storage into multi-purpose community learning centers',
            'Governments required every university student to visit weekly',
            'Home internet connections remained unreliable across Europe'
          ],
          answer: 1, evidenceId: 'b201r1',
          explainVi: 'Đoạn [1] khẳng định thư viện bền vững nhờ tái định vị từ "kho chứa sách yên tĩnh" thành "trung tâm học tập cộng đồng sống động".'
        },
        {
          id: 'b201r2', qNum: 2, type: 'Detail',
          stem: 'Which facility is mentioned as part of modern library interior design in paragraph 2?',
          options: [
            'Private dormitories for visiting researchers',
            'Glass-walled group study pods and digital media labs',
            'Indoor swimming pools for neighborhood youth',
            'Commercial coffee chains with minimum purchase rules'
          ],
          answer: 1, evidenceId: 'b201r2',
          explainVi: 'Đoạn [2] liệt kê rõ "glass-walled study pods", "children’s storytelling corners" và "digital media labs".'
        },
        {
          id: 'b201r3', qNum: 3, type: 'Detail',
          stem: 'How do public libraries differ from cafés according to paragraph 2?',
          options: [
            'Libraries ban laptops and mobile devices',
            'Visitors can stay for hours without having to buy anything',
            'Cafés offer quieter study rooms for exam preparation',
            'Libraries charge a small hourly fee for air conditioning'
          ],
          answer: 1, evidenceId: 'b201r3',
          explainVi: 'Khác với quán cà phê phải mua đồ uống, thư viện là một trong số ít không gian trong nhà miễn phí hoàn toàn ("without paying a single coin").'
        },
        {
          id: 'b201r4', qNum: 4, type: 'Reference',
          stem: 'The word "their" in paragraph 3 refers to ______.',
          options: ['architects', 'librarians', 'senior citizens', 'job seekers'],
          answer: 1, evidenceId: 'b201r4',
          explainVi: '"librarians themselves have expanded their professional mandate" — "their" quy chiếu về các thủ thư (librarians).'
        },
        {
          id: 'b201r5', qNum: 5, type: 'Detail',
          stem: 'What modern community training do librarians organize in paragraph 3?',
          options: [
            'Teaching retirees how to recognize online financial scams',
            'Repairing broken smartphones for local businesses',
            'Offering medical checkups during exam season',
            'Grading official high-school entrance essays'
          ],
          answer: 0, evidenceId: 'b201r5',
          explainVi: '"host weekly workshops helping senior citizens spot online banking scams..."'
        },
        {
          id: 'b201r6', qNum: 6, type: 'EXCEPT',
          stem: 'According to paragraph 3, all of the following are offered or practiced by modern libraries EXCEPT ______.',
          options: [
            'Resume-formatting guidance for job applicants',
            'Workshops on verifying news accuracy for teens',
            'Extended evening opening hours until 9:00 p.m. during exams',
            'Permitting students to sleep overnight in reading halls'
          ],
          answer: 3, evidenceId: 'b201r6',
          explainVi: 'Cuối đoạn [3] ghi rõ "overnight sleeping inside reading halls remains prohibited for safety reasons".'
        },
        {
          id: 'b201r7', qNum: 7, type: 'Vocab',
          stem: 'The word "indispensable" in paragraph 4 is closest in meaning to ______.',
          options: ['unnecessary', 'essential', 'temporary', 'expensive'],
          answer: 1, evidenceId: 'b201r7',
          explainVi: '"Indispensable" = tối quan trọng, không thể thiếu = "essential".'
        },
        {
          id: 'b201r8', qNum: 8, type: 'Purpose',
          stem: 'Why does the author cite Helsinki’s Oodi Central Library in paragraph 4?',
          options: [
            'To criticize cities for wasting funds on musical instruments',
            'To illustrate how modern libraries lend practical tools beyond printed books',
            'To show that Finnish readers prefer physical newspapers over novels',
            'To prove that libraries only succeed in cold northern climates'
          ],
          answer: 1, evidenceId: 'b201r8',
          explainVi: 'Ví dụ Thư viện Oodi (cho mượn máy may, đàn guitar, máy đo chất lượng không khí) minh họa cho dịch vụ cộng đồng đa dạng vượt ra ngoài sách giấy.'
        },
        {
          id: 'b201r9', qNum: 9, type: 'Detail',
          stem: 'What challenge facing modern public libraries is mentioned in paragraph 5?',
          options: [
            'Declining interest among young families',
            'Budget debates between funding digital licenses and maintaining buildings',
            'A shortage of qualified architects in European capitals',
            'Strict laws preventing libraries from buying e-books'
          ],
          answer: 1, evidenceId: 'b201r9',
          explainVi: '"local councils frequently debate whether digital subscriptions deserve budget priority over building upkeep."'
        },
        {
          id: 'b201r10', qNum: 10, type: 'Inference',
          stem: 'What is the author’s overall tone toward modern public libraries?',
          options: ['Skeptical', 'Appreciative and supportive', 'Indifferent', 'Nostalgic for silent book warehouses'],
          answer: 1, evidenceId: 'b201r10',
          explainVi: 'Tác giả ca ngợi rõ ràng ("unmatched social return", "inclusive institution that nurtures lifelong learning...") — thái độ trân trọng và ủng hộ.'
        }
      ]
    },
    writing: {
      task1: {
        register: 'Thư thân mật (Informal Email • ≥120 từ • 1/3 điểm)',
        title: 'Mời bạn người Anh tham dự Lễ hội Đọc sách & Giao lưu Văn hóa cuối tuần',
        promptEn: `Your British friend, Oliver, has just moved to your city for a university exchange semester and mentioned feeling a bit lonely on weekends. Next Saturday, your local public library is hosting a free Cultural Book Fair with live acoustic music and street food stalls.

Write an email to Oliver. In your email, you should:
• invite Oliver to join you at the book fair next Saturday;
• describe two interesting activities happening at the event;
• suggest a convenient time and place to meet beforehand.`,
        outlineVi: [
          'Mở thư thân mật: Hỏi thăm việc hòa nhập của Oliver và mời bạn đi Hội sách Văn hóa thứ Bảy tới.',
          'Mô tả 2 hoạt động hấp dẫn: Gian sách tiếng Anh đổi cũ lấy mới + sân khấu nhạc acoustic & quầy ẩm thực địa phương.',
          'Chốt giờ & điểm hẹn cụ thể: Hẹn 9:00 sáng tại quán cà phê góc phố cạnh cổng thư viện rồi cùng vào.'
        ],
        phrases: [
          'I hope you’re settling into your new apartment!',
          'Are you free next Saturday morning?',
          'There’ll be plenty to enjoy, including...',
          'How about meeting around 9:00 a.m. at...',
          'Let me know if that works for you!'
        ],
        modelEn: `Hi Oliver,

I hope your first couple of weeks at the university have been going smoothly! Since you mentioned wanting to explore more of the city on weekends, I’d love to invite you to the Annual Cultural Book Fair at our Central Library next Saturday.

Admission is completely free, and there is a wonderful lineup of activities. First, they are setting up an English book-swap corner where local students and expats trade novels and chat over iced coffee. Right beside the main courtyard, there will also be live acoustic performances alongside traditional street-food stalls, so you can sample authentic snacks while relaxing in the shade.

How about meeting at 9:00 a.m. at Lotus Café right across from the library’s main gate? We can grab a quick breakfast together before the fair gets crowded.

Let me know if that sounds good to you—I’m really looking forward to catching up!

Warm wishes,
Minh`,
        rubricVi: 'Đạt chuẩn B2 (7.5): Văn phong thân mật tự nhiên (dùng dạng rút gọn I’d, there’ll), giải quyết trọn vẹn 3 gạch đầu dòng, chia đoạn mạch lạc ~165 từ.'
      },
      task2: {
        essayType: 'Luận Quan điểm (Opinion Essay • ≥250 từ • 2/3 điểm)',
        title: 'Học tập kết hợp (Blended Learning) có nên trở thành chuẩn mới ở bậc Đại học?',
        promptEn: `Many universities are replacing a portion of traditional face-to-face lectures with recorded online lessons while keeping seminar discussions on campus (blended learning).

To what extent do you agree or disagree that blended learning is more effective than purely traditional classroom teaching for university students? Write at least 250 words.`,
        outlineVi: [
          'Mở bài: Giới thiệu xu hướng Blended Learning ở đại học + Khẳng định đồng tình rằng mô hình kết hợp hiệu quả vượt trội hơn dạy học truyền thống thuần túy.',
          'Thân bài 1 — Lợi ích của bài giảng trực tuyến nền tảng: Sinh viên được tua lại đoạn kiến thức khó theo nhịp riêng, tiết kiệm thời gian di chuyển và giảm quá tải giảng đường.',
          'Thân bài 2 — Giá trị tối ưu hóa giờ lên lớp trực tiếp: Khi lý thuyết đã xem trước, giờ gặp giảng viên tập trung 100% vào thảo luận nhóm, giải bài tập tình huống và phản hồi chuyên sâu (đồng thời lưu ý cần hướng dẫn kỹ năng tự kỷ luật cho tân sinh viên).',
          'Kết bài: Khẳng định học kết hợp khai thác được điểm mạnh nhất của công nghệ lẫn tương tác thầy–trò.'
        ],
        phrases: [
          'In recent years, higher education has increasingly embraced...',
          'I strongly agree that combining online instruction with on-campus seminars...',
          'First and foremost, recorded lectures empower students to...',
          'Equally important, freeing classroom hours from one-way lecturing allows...',
          'In conclusion, blended learning captures the strengths of both worlds...'
        ],
        modelEn: `Over the past decade, digital platforms have reshaped how universities deliver knowledge. Rather than relying exclusively on crowded lecture halls, many institutions now combine recorded online modules with interactive on-campus seminars. I strongly agree that this blended approach is significantly more effective than purely traditional classroom teaching.

First and foremost, moving foundational theory online allows students to learn at their own pace. In a conventional ninety-minute lecture, professors must speak at a single speed, leaving slower note-takers confused while faster learners grow bored. With pre-recorded videos and digital quizzes, undergraduates can pause, replay complex formulas, and review explanations before exams. Moreover, reducing unnecessary commutes two days a week saves students both travel expenses and physical fatigue, enabling them to devote more energy to independent reading and part-time internships.

Equally important, blended learning dramatically elevates the quality of face-to-face time on campus. When students absorb basic definitions beforehand, in-person seminars are no longer wasted on one-way dictation. Instead, lecturers can dedicate classroom hours to case-study debates, laboratory problem-solving, and personalized feedback—activities that truly develop critical thinking. Although skeptics rightly note that first-year students may struggle with self-discipline at first, simple weekly online checkpoints and clear study calendars easily keep learners on track.

In conclusion, purely traditional lecturing struggles to accommodate diverse student needs in the modern era. By uniting the flexibility of digital resources with the depth of live academic mentorship, blended learning provides a far more engaging and effective university education.`,
        rubricVi: 'Đạt chuẩn B2+ (7.5–8.0): Lập luận cân đối, có thừa nhận phản biện nhẹ ở cuối Thân bài 2 ("Although skeptics rightly note..."), từ vựng học thuật vừa tầm, độ dài ~270 từ.'
      }
    },
    speaking: {
      part1: [
        {
          topicEn: 'Let’s talk about your study or reading space.',
          questions: [
            { q: 'Where do you usually prefer to study or read—at home, in a library, or in a café?', sample: 'I usually study best in a quiet corner of my home desk in the morning, though when I need deep focus for exam prep, I head to the public library because seeing others concentrate motivates me.' },
            { q: 'Do you like studying alone or in a small group?', sample: 'I prefer studying alone first to understand the core material, and then joining a two- or three-person study group to test each other and exchange perspectives.' },
            { q: 'What helps you stay focused when you have a tight deadline?', sample: 'I switch my phone to airplane mode and work in focused forty-five-minute blocks with brief stretching breaks in between.' }
          ]
        },
        {
          topicEn: 'Now, let’s talk about your hometown.',
          questions: [
            { q: 'What is your favorite public place in your hometown?', sample: 'My favorite spot is the tree-lined walking path around the central lake, where residents of all ages gather to jog and chat every evening.' },
            { q: 'How has your hometown changed over the last ten years?', sample: 'It has modernized rapidly with wider boulevards, new coffee shops, and cleaner public parks, although rush-hour traffic has also grown busier.' },
            { q: 'Would you recommend your hometown to foreign tourists?', sample: 'Definitely, especially for travelers who appreciate authentic local street food, friendly people, and peaceful historic neighborhoods.' }
          ]
        }
      ],
      part2: {
        situationEn: 'Your younger cousin wants to improve her spoken English from B1 to B2 within six months before starting university. Three study options are being considered:',
        options: [
          { label: 'Option A', text: 'Joining a small-group speaking class with a qualified local teacher' },
          { label: 'Option B', text: 'Practicing daily using a free smartphone language app' },
          { label: 'Option C', text: 'Watching English movies without subtitles every night' }
        ],
        frameworkVi: [
          'Chọn Option A (Lớp nói nhóm nhỏ với giáo viên có chuyên môn).',
          '2 ưu điểm của Option A: Được sửa trực tiếp lỗi phát âm/ngữ pháp theo chuẩn B2 và có bạn học tương tác phản xạ 2 chiều.',
          'Phản biện B & C: App miễn phí dễ chán và ít sửa lỗi phát triển ý dài; xem phim không phụ đề dễ gây nản với trình độ B1 và chỉ luyện nghe thụ động chứ chưa buộc phải nói.'
        ],
        modelSpeech: `Considering that my cousin aims to move from B1 to B2 in just six months before university, I believe Option A—joining a small-group speaking class with a qualified teacher—is the most reliable choice.

There are two clear reasons for this. First, moving up to B2 requires structured feedback on pronunciation, grammar accuracy, and idea development, which an experienced teacher can provide immediately. Second, practicing in a small group builds real conversational confidence and keeps her accountable to a fixed weekly schedule.

By comparison, while free smartphone apps are convenient for reviewing vocabulary on the bus, they cannot hold nuanced two-way discussions and learners easily lose discipline after a few weeks. Similarly, watching movies without subtitles is enjoyable for listening exposure, yet at the B1 level it can feel overwhelming and does not actively train speaking fluency.

Therefore, a small-group class gives her the fastest and most structured path to B2.`
      },
      part3: {
        centralTopic: 'Extracurricular clubs play a vital role in university life',
        nodes: {
          top: 'Builds teamwork & leadership',
          left: 'Expands social friendships',
          right: 'Relieves academic stress',
          ownIdea: '[Your own idea] → Strengthens future job CVs'
        },
        modelSpeech: `Participating in extracurricular clubs is far more than a pastime; it is an essential part of a well-rounded university education.

First, student clubs build practical teamwork and leadership skills. Organizing a charity fundraiser or debate competition teaches undergraduates how to budget, resolve disagreements, and lead meetings—abilities rarely mastered from textbooks alone. Second, clubs expand social networks beyond one’s own faculty, helping freshmen who moved away from home form supportive friendships quickly. Third, weekly sports, music, or photography sessions offer healthy relief from exam pressure, refreshing students’ minds for lectures.

Adding my own idea, active club involvement makes graduates stand out to employers. Recruiters value candidates who demonstrate initiative and real project experience alongside good academic grades.

In short, balancing coursework with meaningful club activities prepares students for both personal happiness and career success.`,
        followUps: [
          { q: 'Can joining too many clubs negatively affect a student’s academic results?', sample: 'Yes, if students overcommit without prioritizing deadlines. Choosing one or two clubs aligned with personal interests is far healthier than signing up for five.' },
          { q: 'Should universities make volunteering a mandatory requirement for graduation?', sample: 'Offering modest credit incentives works better than strict compulsion, so students volunteer with genuine enthusiasm rather than treating it as paperwork.' },
          { q: 'How do university clubs today differ from clubs twenty years ago?', sample: 'Modern clubs collaborate online across campuses and focus heavily on tech startups, mental health, and environmental sustainability alongside traditional arts and sports.' }
        ]
      }
    }
  },

  // =========================================================================
  // ĐỀ B2-02: Sức khỏe Cộng đồng, Đi bộ Đô thị & Thói quen Dinh dưỡng
  // =========================================================================
  {
    id: 'b2-02',
    code: 'Đề B2-02',
    level: 'B2',
    targetBand: '6.0 – 7.5 (Bậc 4)',
    title: 'Sức khỏe Cộng đồng, Đi bộ Đô thị & Lối sống Cân bằng',
    themeVi: 'Sức khỏe & Đời sống Hằng ngày',
    syllabusNotesVi: [
      'Nghe hiểu B2: Nhận diện thông tin loại trừ (ngoại lệ y tế/lịch hẹn), nắm đề xuất cải thiện sức khỏe và hiểu lý do khoa học cơ bản.',
      'Đọc hiểu B2: Rèn kỹ năng tìm dẫn chứng số liệu sức khỏe, phân biệt ý chính và suy luận thực tế trên văn bản khoa học thường thức.',
      'Viết & Nói B2: Thư trang trọng góp ý dịch vụ thể thao + Bài luận Causes & Solutions chuẩn cấu trúc song song; Nói Part 3 về Bữa cơm gia đình.'
    ],
    listening: [
      {
        partLabel: 'Part 1 • Thông báo ngắn (Câu 1–3)',
        recordings: [
          {
            id: 'b202-l1',
            title: 'Announcement 1 — Lịch khám sức khỏe định kỳ nhân viên',
            lines: [
              {
                speaker: 'Nurse',
                en: 'Good morning, staff members. Annual health screenings will take place in Conference Room C next Tuesday and Wednesday from 7:30 a.m. to 11:30 a.m. Please avoid eating breakfast or drinking sweet coffee for at least eight hours before your blood draw; plain water is completely fine. Eye exams do not require fasting.',
                vi: 'Chào buổi sáng các nhân viên. Đợt khám sức khỏe định kỳ diễn ra tại Phòng họp C vào thứ Ba và thứ Tư tuần tới từ 7:30 đến 11:30 sáng. Vui lòng không ăn sáng hay uống cà phê ngọt ít nhất 8 tiếng trước khi lấy máu; nước lọc hoàn toàn được phép. Khám mắt không cần nhịn ăn.'
              }
            ],
            questions: [
              {
                qNum: 1,
                stem: 'What are employees allowed to consume right before their blood test?',
                options: ['Sweet iced coffee', 'A light fruit breakfast', 'Plain water', 'Orange juice'],
                answer: 2,
                explainVi: 'Thông báo dặn tránh ăn sáng và cà phê ngọt ít nhất 8 giờ, chỉ được uống "plain water" (nước lọc).'
              }
            ]
          },
          {
            id: 'b202-l2',
            title: 'Announcement 2 — Thay đổi lịch lớp Yoga buổi tối',
            lines: [
              {
                speaker: 'Receptionist',
                en: 'Members enrolled in the 6:30 p.m. beginner yoga class at Harmony Fitness should note a brief schedule shift this Thursday. Because Studio 1 is receiving new wooden flooring, Thursday’s session will move to the rooftop garden at 7:00 p.m. Mats are provided free of charge, so just bring a light towel.',
                vi: 'Hội viên lớp yoga cơ bản 18:30 tại Harmony Fitness lưu ý thay đổi nhỏ vào thứ Năm tuần này. Vì Phòng tập 1 đang lát sàn gỗ mới, buổi tập thứ Năm chuyển lên vườn sân thượng lúc 19:00. Thảm tập được phát miễn phí, bạn chỉ cần mang khăn nhỏ.'
              }
            ],
            questions: [
              {
                qNum: 2,
                stem: 'Why has Thursday’s yoga class been moved to the rooftop garden?',
                options: [
                  'The instructor prefers teaching outdoors',
                  'Studio 1 is having new flooring installed',
                  'Too many new members signed up this week',
                  'The air conditioner in Studio 1 broke down'
                ],
                answer: 1,
                explainVi: '"Because Studio 1 is receiving new wooden flooring..."'
              }
            ]
          },
          {
            id: 'b202-l3',
            title: 'Announcement 3 — Chương trình hiến máu tình nguyện',
            lines: [
              {
                speaker: 'Coordinator',
                en: 'Our community blood drive returns to City Hall Plaza this Sunday morning. Healthy volunteers aged eighteen to sixty who weigh at least forty-five kilograms are warmly invited to participate. Remember to bring a valid national ID card and eat a nutritious, low-fat meal beforehand.',
                vi: 'Ngày hội hiến máu cộng đồng trở lại Quảng trường Tòa thị chính sáng Chủ nhật này. Tình nguyện viên khỏe mạnh từ 18 đến 60 tuổi nặng ít nhất 45 kg được chào đón tham gia. Nhớ mang theo căn cước công dân hợp lệ và ăn bữa nhẹ ít béo trước khi đến.'
              }
            ],
            questions: [
              {
                qNum: 3,
                stem: 'What must volunteers bring to participate in the blood drive?',
                options: ['A doctor’s fitness letter', 'An official national ID card', 'A packed high-fat lunch', 'Previous blood test printouts'],
                answer: 1,
                explainVi: '"Remember to bring a valid national ID card..."'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 2 • Hội thoại mở rộng (Câu 4–7)',
        recordings: [
          {
            id: 'b202-l4',
            title: 'Conversation — Cải thiện chế độ ăn trưa và thói quen vận động nơi công sở',
            lines: [
              {
                speaker: 'Man',
                en: 'Linh, I’ve noticed I always feel terribly sleepy around two o’clock after lunch. I even drink a second cup of strong coffee, yet my afternoon focus barely improves.',
                vi: 'Linh ơi, mình để ý cứ tầm 2 giờ chiều sau bữa trưa là buồn ngủ rũ rượi. Dù uống thêm cốc cà phê đậm thứ hai mà độ tập trung buổi chiều cũng chẳng khá hơn.'
              },
              {
                speaker: 'Woman',
                en: 'That sounds familiar! What do you usually order for lunch? Heavy fried rice or sweet milk tea right after eating causes a rapid blood-sugar spike followed by a sharp energy crash.',
                vi: 'Nghe quen quá! Cậu hay gọi gì cho bữa trưa? Cơm chiên nhiều dầu hay trà sữa ngọt ngay sau ăn làm đường huyết tăng vọt rồi tụt năng lượng đột ngột đấy.'
              },
              {
                speaker: 'Man',
                en: 'Guilty as charged—I usually grab quick fried noodles at my desk while answering emails. And drinking coffee at three p.m. probably ruins my sleep at night too.',
                vi: 'Trúng phóc rồi—mình hay ăn vội mì xào ngay tại bàn vừa ăn vừa trả lời email. Chắc uống cà phê lúc 3 giờ chiều còn làm tối khó ngủ nữa.'
              },
              {
                speaker: 'Woman',
                en: 'Try switching to balanced portions with grilled protein and vegetables, and step away from your screen for a brisk ten-minute walk around the park after lunch. A couple of us walk at 12:40 every weekday—come join us tomorrow!',
                vi: 'Thử chuyển sang suất ăn cân bằng có đạm nướng và rau xanh, rồi rời màn hình đi bộ nhanh 10 phút quanh công viên sau bữa trưa xem. Mấy anh chị em mình đi bộ lúc 12:40 mỗi ngày trong tuần—mai đi cùng tụi mình nhé!'
              }
            ],
            questions: [
              {
                qNum: 4,
                stem: 'What problem is the man experiencing at work?',
                options: [
                  'Skipping lunch because of tight deadlines',
                  'Feeling severe drowsiness during early afternoon hours',
                  'Headaches caused by loud office air conditioning',
                  'Allergies triggered by the office cafeteria food'
                ],
                answer: 1,
                explainVi: 'Bạn nam chia sẻ luôn buồn ngủ rũ rượi khoảng 2 giờ chiều sau ăn trưa.'
              },
              {
                qNum: 5,
                stem: 'According to Linh, what causes the afternoon energy crash?',
                options: [
                  'Drinking too much cold water at noon',
                  'Eating heavy fried dishes and sugary drinks that spike blood sugar',
                  'Walking outside in direct sunlight',
                  'Working standing up instead of sitting'
                ],
                answer: 1,
                explainVi: 'Linh giải thích đồ ăn nhiều dầu mỡ/đồ uống ngọt gây tăng đường huyết nhanh rồi tụt năng lượng đột ngột.'
              },
              {
                qNum: 6,
                stem: 'What mistake does the man admit about his afternoon coffee habit?',
                options: [
                  'It costs too much every week',
                  'Drinking it at 3 p.m. likely disrupts his nighttime sleep',
                  'He spills it on his office keyboard',
                  'He forgets to add milk to it'
                ],
                answer: 1,
                explainVi: '"drinking coffee at three p.m. probably ruins my sleep at night too."'
              },
              {
                qNum: 7,
                stem: 'What does Linh invite the man to do tomorrow at 12:40?',
                options: [
                  'Cook lunch together in the office pantry',
                  'Join colleagues for a short brisk walk in the nearby park',
                  'Attend a seminar on caffeine reduction',
                  'Sign up for a five-kilometer weekend marathon'
                ],
                answer: 1,
                explainVi: '"A couple of us walk at 12:40 every weekday—come join us tomorrow!"'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 3 • Bài giảng sức khỏe (Câu 8–12)',
        recordings: [
          {
            id: 'b202-l5',
            title: 'Talk — Quy tắc 7–8 Giờ Ngủ & Tầm quan trọng của Sự Đều đặn',
            lines: [
              {
                speaker: 'Doctor',
                en: 'Many busy professionals treat sleep like a bank account: they sleep only five hours on weeknights and hope to repay their "sleep debt" by sleeping eleven hours on Sunday morning. Unfortunately, human biology does not work like a simple savings ledger.',
                vi: 'Nhiều người bận rộn coi giấc ngủ như tài khoản ngân hàng: ngày thường chỉ ngủ 5 tiếng rồi hy vọng trả "nợ ngủ" bằng cách ngủ 11 tiếng sáng Chủ nhật. Đáng tiếc là sinh học con người không vận hành như sổ tiết kiệm đơn giản.'
              },
              {
                speaker: 'Doctor',
                en: 'While sleeping in on weekends relieves temporary fatigue, shifting your wake-up time by three or four hours creates "social jet lag"—leaving your internal body clock disoriented on Monday morning as if you had flown across three time zones.',
                vi: 'Dù ngủ nướng cuối tuần giúp đỡ mệt tức thời, việc lệch giờ thức dậy 3–4 tiếng tạo ra hiện tượng "lệch múi giờ xã hội"—khiến đồng hồ sinh học rối loạn vào sáng thứ Hai hệt như bạn vừa bay qua 3 múi giờ.'
              },
              {
                speaker: 'Doctor',
                en: 'Recent clinical studies show that wake-time consistency predicts cardiovascular health even more strongly than total weekend sleep hours. Keeping your wake-up time within a forty-five-minute window all week, combined with a cool, dark bedroom, delivers far deeper restorative sleep.',
                vi: 'Nghiên cứu lâm sàng gần đây chỉ ra tính đều đặn của giờ thức dậy dự báo sức khỏe tim mạch mạnh hơn cả tổng số giờ ngủ bù cuối tuần. Giữ giờ thức dậy chênh lệch không quá 45 phút suốt cả tuần, kết hợp phòng ngủ mát và tối, mang lại giấc ngủ phục hồi sâu hơn nhiều.'
              }
            ],
            questions: [
              {
                qNum: 8,
                stem: 'What common habit does the speaker criticize at the beginning?',
                options: [
                  'Taking short fifteen-minute naps after lunch',
                  'Cutting weekday sleep short and trying to catch up heavily on weekends',
                  'Waking up early to exercise before breakfast',
                  'Sleeping in cool, dark rooms during summer'
                ],
                answer: 1,
                explainVi: 'Bác sĩ chỉ ra sai lầm coi giấc ngủ như tài khoản ngân hàng: ngủ thiếu 5 tiếng ngày thường rồi ngủ bù 11 tiếng Chủ nhật.'
              },
              {
                qNum: 9,
                stem: 'What is "social jet lag" as explained in the talk?',
                options: [
                  'Exhaustion caused by frequent international business flights',
                  'Clock disruption from waking up several hours later on weekends than on weekdays',
                  'Anxiety from attending too many social dinners at night',
                  'Insomnia triggered by loud city traffic'
                ],
                answer: 1,
                explainVi: 'Lệch giờ thức dậy 3–4 tiếng cuối tuần làm đồng hồ sinh học rối loạn sáng thứ Hai giống như lệch múi giờ khi bay xa.'
              },
              {
                qNum: 10,
                stem: 'According to recent clinical studies, what strongly predicts cardiovascular health?',
                options: [
                  'Sleeping eleven hours every Sunday',
                  'Waking up at a consistent time throughout the week',
                  'Drinking herbal tea right after waking up',
                  'Avoiding all daytime sunlight'
                ],
                answer: 1,
                explainVi: '"wake-time consistency predicts cardiovascular health even more strongly than total weekend sleep hours."'
              },
              {
                qNum: 11,
                stem: 'How much variation in wake-up time does the speaker consider acceptable across the week?',
                options: ['No more than 10 minutes', 'Within 45 minutes', 'Up to three hours', 'Exactly four hours'],
                answer: 1,
                explainVi: '"Keeping your wake-up time within a forty-five-minute window all week..."'
              },
              {
                qNum: 12,
                stem: 'Which bedroom condition is recommended for deeper sleep?',
                options: ['Warm and brightly lit', 'Cool and dark', 'Equipped with a television', 'Completely silent with bright nightlights'],
                answer: 1,
                explainVi: '"combined with a cool, dark bedroom, delivers far deeper restorative sleep."'
              }
            ]
          }
        ]
      }
    ],
    reading: {
      title: 'The Quiet Power of Daily Walking in Modern Cities',
      topicVi: 'Y học Dự phòng & Thiết kế Đô thị Lành mạnh',
      wordCount: 455,
      passageHtml: `
        <p><span class="para-tag">[1]</span> When health magazines feature fitness advice, they often showcase expensive boutique gyms, intense marathon training, or high-tech smartwatches. <mark class="ev-mark" data-ev="b202r1">Yet public health researchers increasingly emphasize that one of the most powerful preventive medicines costs nothing at all: regular brisk walking woven naturally into daily commutes and neighborhood errands.</mark></p>

        <p><span class="para-tag">[2]</span> For decades, fitness marketing popularized the round target of 10,000 steps per day—a slogan originally created by a Japanese pedometer company in 1965 rather than a medical board. <mark class="ev-mark" data-ev="b202r2">Large-scale epidemiological studies published in recent years clarify that substantial cardiovascular and longevity benefits begin much earlier, around 7,000 to 8,000 daily steps, with brisk pace adding extra protection for blood vessels and metabolic regulation.</mark></p>

        <p><span class="para-tag">[3]</span> Equally remarkable are the cognitive dividends of walking outdoors. <mark class="ev-mark" data-ev="b202r3">In a classic Stanford University experiment, participants who walked for twenty minutes along tree-lined campus paths generated sixty percent more creative ideas on divergent-thinking tests than peers who remained seated indoors.</mark> Walking gently elevates cerebral blood flow while letting the mind wander freely without demanding intense conscious effort—which explains why countless writers and scientists historically relied on daily strolls to untangle stubborn problems.</p>

        <p><span class="para-tag">[4]</span> Despite <mark class="ev-mark" data-ev="b202r4">its</mark> proven advantages, walking rates have plummeted in many sprawling metropolises. <mark class="ev-mark" data-ev="b202r5">Urban planners point out that citizens rarely avoid walking out of pure laziness; rather, cracked pavements occupied by parked motorbikes, missing shade trees, and dangerous multi-lane crossings actively discourage pedestrians.</mark> <mark class="ev-mark" data-ev="b202r6">Where cities widen sidewalks, plant dense street canopies, and link bus stations directly to residential blocks, daily walking rises rapidly among children, office workers, and older adults alike—even without gym subsidies or advertising campaigns.</mark></p>

        <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="b202r7">Furthermore, walkable streets generate measurable economic vitality for local commerce.</mark> <mark class="ev-mark" data-ev="b202r8">Retail surveys in Singapore and Melbourne confirm that shoppers arriving on foot stop at neighborhood bakeries, pharmacies, and bookstores more frequently than motorists speeding past in enclosed cars.</mark> <mark class="ev-mark" data-ev="b202r9">Building safe, shaded footpaths is therefore far from a decorative <mark class="ev-mark" data-ev="b202r10">luxury</mark>: it is an accessible investment in public health, mental clarity, and thriving street life.</mark></p>
      `,
      questions: [
        {
          id: 'b202r1', qNum: 1, type: 'Main Idea',
          stem: 'What is the main argument of the passage?',
          options: [
            'Smartwatches are unreliable tools for counting daily steps',
            'Everyday walking brings broad physical, mental, and economic benefits when cities support pedestrians',
            'Running marathons is dangerous for office workers over forty',
            'Boutique gyms should replace neighborhood parks in dense cities'
          ],
          answer: 1, evidenceId: 'b202r1',
          explainVi: 'Toàn bài chứng minh lợi ích lớn của đi bộ hằng ngày về sức khỏe, sáng tạo và thương mại khi đô thị đầu tư hạ tầng vỉa hè thân thiện.'
        },
        {
          id: 'b202r2', qNum: 2, type: 'Detail',
          stem: 'What do recent epidemiological studies reveal about daily step counts?',
          options: [
            'People gain zero health benefits unless they walk 15,000 steps',
            'Major health gains already appear around 7,000 to 8,000 steps, especially at a brisk pace',
            'The 10,000-step rule was established by European heart surgeons in 1965',
            'Walking speed has no influence on cardiovascular protection'
          ],
          answer: 1, evidenceId: 'b202r2',
          explainVi: 'Con số 10.000 bước vốn là khẩu hiệu quảng cáo năm 1965; nghiên cứu dịch tễ chỉ ra lợi ích rõ rệt đã đạt được ở mức 7.000–8.000 bước/ngày.'
        },
        {
          id: 'b202r3', qNum: 3, type: 'Detail',
          stem: 'In the Stanford experiment (paragraph 3), how did outdoor walkers perform compared to seated peers?',
          options: [
            'They solved arithmetic problems twice as fast',
            'They produced sixty percent more creative ideas',
            'They memorized longer lists of historical dates',
            'They felt more fatigued immediately afterward'
          ],
          answer: 1, evidenceId: 'b202r3',
          explainVi: 'Người đi bộ 20 phút dưới tán cây tạo ra nhiều hơn 60% ý tưởng sáng tạo so với nhóm ngồi trong phòng.'
        },
        {
          id: 'b202r4', qNum: 4, type: 'Reference',
          stem: 'The word "its" in paragraph 4 refers to ______.',
          options: ['brain blood flow’s', 'walking’s', 'laziness’s', 'a metropolis’s'],
          answer: 1, evidenceId: 'b202r4',
          explainVi: '"Despite its proven advantages, walking rates have plummeted..." — "its" quy chiếu về việc đi bộ (walking).'
        },
        {
          id: 'b202r5', qNum: 5, type: 'Detail',
          stem: 'According to urban planners in paragraph 4, why do many city residents walk less?',
          options: [
            'They prefer buying expensive gym memberships',
            'Poor sidewalks, lack of shade, and unsafe crossings deter walking',
            'Doctors warn against walking outdoors during mild weather',
            'Public buses are banned from residential streets'
          ],
          answer: 1, evidenceId: 'b202r5',
          explainVi: 'Nguyên nhân không phải do lười biếng mà do vỉa hè nứt vỡ bị xe máy chiếm chỗ, thiếu bóng mát và nút giao nguy hiểm.'
        },
        {
          id: 'b202r6', qNum: 6, type: 'Inference',
          stem: 'What can be inferred from paragraph 4 about increasing walking rates in cities?',
          options: [
            'Improving physical street design is more effective than posters or gym discounts',
            'Only young office workers benefit from shaded footpaths',
            'Advertising campaigns double walking rates even on broken pavements',
            'Older adults rarely use upgraded sidewalks'
          ],
          answer: 0, evidenceId: 'b202r6',
          explainVi: 'Khi cải tạo vỉa hè, trồng cây bóng mát và nối thẳng trạm xe buýt, mọi lứa tuổi đi bộ nhiều hẳn lên "even without gym subsidies or advertising campaigns".'
        },
        {
          id: 'b202r7', qNum: 7, type: 'Purpose',
          stem: 'Why does the author introduce retail surveys in Singapore and Melbourne in paragraph 5?',
          options: [
            'To show that cars are completely banned in both countries',
            'To demonstrate that pedestrian-friendly streets also boost local small shops',
            'To complain about high bakery prices in downtown areas',
            'To argue that online shopping hurts street canopies'
          ],
          answer: 1, evidenceId: 'b202r8',
          explainVi: 'Dẫn chứng khảo sát bán lẻ chứng minh phố đi bộ tốt giúp tăng sức mua cho tiệm bánh, nhà thuốc, hiệu sách địa phương.'
        },
        {
          id: 'b202r8', qNum: 8, type: 'EXCEPT',
          stem: 'According to the passage, walkable neighborhoods are linked to all of the following EXCEPT ______.',
          options: [
            'better cardiovascular and metabolic health',
            'stronger creative problem-solving',
            'higher foot traffic for neighborhood businesses',
            'guaranteed elimination of all urban traffic accidents'
          ],
          answer: 3, evidenceId: 'b202r8',
          explainVi: 'Bài đọc nhắc sức khỏe tim mạch, sáng tạo và sức sống cửa hàng địa phương; không tuyên bố xóa bỏ hoàn toàn mọi tai nạn giao thông.'
        },
        {
          id: 'b202r9', qNum: 9, type: 'Detail',
          stem: 'How does the author describe safe, shaded footpaths in the final sentence?',
          options: [
            'An optional decorative project for wealthy suburbs',
            'A practical investment supporting health, thinking, and local street vitality',
            'A temporary measure until self-driving cars arrive',
            'A burden on municipal hospital budgets'
          ],
          answer: 1, evidenceId: 'b202r9',
          explainVi: 'Câu kết khẳng định vỉa hè an toàn rợp bóng cây là khoản đầu tư thiết thực cho y tế công cộng, sự minh mẫn và sức sống đường phố.'
        },
        {
          id: 'b202r10', qNum: 10, type: 'Vocab',
          stem: 'The word "luxury" in paragraph 5 is closest in meaning to ______.',
          options: ['non-essential extravagance', 'urgent medical need', 'public transportation', 'scientific discovery'],
          answer: 0, evidenceId: 'b202r10',
          explainVi: '"far from a decorative luxury" = không phải thứ xa xỉ trang trí không thiết yếu ("non-essential extravagance").'
        }
      ]
    },
    writing: {
      task1: {
        register: 'Thư trang trọng (Formal Email • ≥120 từ • 1/3 điểm)',
        title: 'Góp ý cải thiện vệ sinh và trang thiết bị tại Trung tâm Thể thao',
        promptEn: `You have been a regular member of Greenlife Sports Center for over a year. Recently, you noticed that three treadmills have remained out of order for two weeks and the locker-room ventilation has been poor during evening peak hours.

Write a formal email to the Center Manager, Mr. David Le. In your email, you should:
• mention what you appreciate about the sports center;
• explain the two maintenance problems clearly;
• suggest practical ways to resolve them promptly.`,
        outlineVi: [
          'Mở thư: Chào Mr. Le, nêu tư cách hội viên hơn 1 năm và khen ngợi đội ngũ huấn luyện viên/không gian hồ bơi.',
          'Thân thư 1: Mô tả cụ thể 2 vấn đề (3 máy chạy bộ hỏng suốt 2 tuần gây chờ lâu + hệ thống thông gió phòng thay đồ kém vào giờ cao điểm buổi tối).',
          'Thân thư 2: Đề xuất sửa nhanh hoặc đặt lịch bảo trì định kỳ, thông báo tiến độ sửa chữa và vệ sinh quạt thông gió phòng thay đồ.',
          'Kết thư: Cảm ơn sự quan tâm + Yours sincerely.'
        ],
        phrases: [
          'I am writing as a long-standing member of Greenlife Sports Center to...',
          'First, I truly appreciate the friendly staff and clean swimming facilities.',
          'However, two recent maintenance issues have affected evening workouts.',
          'To keep members satisfied, I would kindly suggest...',
          'Thank you for your prompt attention to these matters.'
        ],
        modelEn: `Dear Mr. Le,

I am writing as a loyal member of Greenlife Sports Center for the past fourteen months to share some constructive feedback regarding our facilities. First of all, I truly appreciate your helpful trainers and the spotless condition of the swimming pool, which make exercising here a pleasure.

Recently, however, two maintenance problems have affected many evening visitors. Firstly, three of the six cardio treadmills have displayed "Out of Order" signs for nearly two weeks, leading to long queues between 6:00 p.m. and 8:00 p.m. Secondly, the ventilation system in the men’s locker room has felt noticeably stuffy during peak hours, creating an unpleasant odor after intense workouts.

To resolve these issues smoothly, could your technical team prioritize repairing the broken treadmills this week and post an estimated repair date on the noticeboard? Checking and cleaning the locker-room exhaust fans before the evening rush would also greatly improve air quality.

Thank you very much for your time and attention. I look forward to seeing these improvements soon.

Yours sincerely,
Tuan Pham`,
        rubricVi: 'Đạt chuẩn B2 (7.5): Giọng văn lịch sự, có mở đầu khen trước khi góp ý (chiến thuật vàng trong thư phàn nàn VSTEP), giải quyết trọn vẹn 3 yêu cầu, ~175 từ.'
      },
      task2: {
        essayType: 'Nguyên nhân & Giải pháp (Causes & Solutions • ≥250 từ • 2/3 điểm)',
        title: 'Vì sao giới trẻ ngày càng phụ thuộc vào đồ ăn nhanh và giải pháp khắc phục?',
        promptEn: `In many cities today, teenagers and young adults rely heavily on fast food and sugary delivery drinks instead of home-cooked meals.

What are the main causes of this trend, and what practical measures can be taken to encourage healthier eating habits? Write at least 250 words.`,
        outlineVi: [
          'Mở bài: Nêu thực trạng tiêu thụ đồ ăn nhanh & trà sữa giao tận nơi tăng mạnh ở giới trẻ + Dẫn dắt 2 nguyên nhân và 2 giải pháp đồng bộ.',
          'Thân bài 1 (2 Nguyên nhân): (1) Nhịp học tập/làm việc gấp gáp kết hợp ứng dụng giao đồ ăn khuyến mãi 24/7 làm thực phẩm chế biến sẵn tiện và rẻ trước mắt; (2) Quảng cáo mạng xã hội bắt mắt và thiếu kỹ năng nấu ăn cơ bản ở học sinh.',
          'Thân bài 2 (2 Giải pháp đối xứng): (1) Nhà trường và gia đình dạy kỹ năng chuẩn bị bữa ăn đơn giản trong 15 phút và cải thiện chất lượng căng tin; (2) Chính quyền yêu cầu ghi rõ nhãn đường/calo trên thực đơn ứng dụng và đánh thuế nhẹ đồ uống quá nhiều đường để trợ giá trái cây/rau sạch.',
          'Kết bài: Khẳng định cần kết hợp giáo dục thói quen từ sớm với quy định minh bạch dinh dưỡng.'
        ],
        phrases: [
          'In contemporary cities, convenience meals and sugary beverages have increasingly replaced...',
          'Two primary factors explain this widespread dietary shift.',
          'Compounding this busy schedule is aggressive digital marketing...',
          'Encouraging healthier habits requires practical steps from both schools and authorities.',
          'In conclusion, tackling youth reliance on fast food demands...'
        ],
        modelEn: `Across rapidly modernizing cities, home-cooked family meals are steadily giving way to fast food and sweetened delivery drinks, particularly among teenagers and young adults. Examining the root causes of this dietary shift is vital to designing workable solutions.

Two primary factors explain why young people rely so heavily on processed convenience food. First, hectic academic schedules and long working hours leave minimal time for grocery shopping and cooking. Smartphone delivery apps amplify this temptation by offering constant discount vouchers that deliver fried chicken or milk tea to one’s doorstep within twenty minutes. Second, aggressive social-media advertising makes high-sugar snacks look trendy and social, while many schools no longer teach basic nutrition or simple cooking skills, leaving young graduates unsure how to prepare quick, affordable meals at home.

Reversing this unhealthy trend demands practical action from both educational institutions and public authorities. At the school and family level, practical workshops teaching students how to cook nutritious fifteen-minute meals can remove the fear of the kitchen, while university cafeterias should offer reasonably priced salad bowls, fruit, and grilled dishes alongside conventional options. At the policy level, governments should require food-delivery platforms and restaurant chains to display clear calorie and sugar warnings beside every item, helping young consumers make informed choices rather than relying on attractive promotional photos.

In conclusion, tight schedules, instant delivery apps, and persuasive marketing drive youth dependence on fast food. By combining practical cooking education with transparent nutrition labeling, society can make healthy eating convenient and appealing once again.`,
        rubricVi: 'Đạt chuẩn B2+ (7.5–8.0): Cấu trúc Nguyên nhân – Giải pháp cân xứng rõ ràng, từ vựng dinh dưỡng & chính sách chuẩn xác, ~265 từ.'
      }
    },
    speaking: {
      part1: [
        {
          topicEn: 'Let’s talk about your daily routine.',
          questions: [
            { q: 'Are you more productive in the morning or late at night?', sample: 'I am definitely a morning person. My mind feels clearest between seven and eleven a.m., so I always tackle difficult reading or writing tasks early in the day.' },
            { q: 'What is one healthy habit you try to maintain every weekday?', sample: 'I make sure to drink plenty of plain water and walk briskly for twenty minutes after dinner rather than sitting right in front of the television.' },
            { q: 'How do you usually unwind after a stressful workday?', sample: 'Cooking a simple warm dinner while listening to soft acoustic music helps me switch off from work responsibilities peacefully.' }
          ]
        },
        {
          topicEn: 'Now, let’s talk about food and cooking.',
          questions: [
            { q: 'How often do you cook at home during the week?', sample: 'I cook about four or five evenings a week because home-cooked dishes are fresher, less oily, and much more economical than eating out daily.' },
            { q: 'What traditional Vietnamese dish would you introduce to a foreign visitor?', sample: 'I would recommend bun cha because it balances grilled pork, fresh green herbs, and light sweet-and-sour dipping sauce harmoniously.' },
            { q: 'Do you think young people today know how to cook as well as their parents did?', sample: 'Generally not yet, because busy study schedules and delivery apps make ordering food effortless, though many young adults are rediscovering cooking through short recipe videos.' }
          ]
        }
      ],
      part2: {
        situationEn: 'Your friend has been working overtime all month and feels mentally exhausted. She asks your advice on choosing a relaxing weekend activity to recharge:',
        options: [
          { label: 'Option A', text: 'Spending a quiet morning cycling and having tea in a botanical park' },
          { label: 'Option B', text: 'Going on a full-day shopping spree at a busy downtown mall' },
          { label: 'Option C', text: 'Staying in bed all weekend binge-watching television series' }
        ],
        frameworkVi: [
          'Chọn Option A (Đạp xe nhẹ và uống trà thư giãn tại công viên thực vật).',
          '2 lý do: Ánh nắng sớm & vận động nhẹ kích thích endorphin giải tỏa căng thẳng thần kinh; không gian xanh yên tĩnh tách biệt hoàn toàn khỏi màn hình.',
          'Phản biện B & C: Trung tâm thương mại ồn ào, đông đúc và tốn tiền dễ mệt chân hơn; nằm lì xem phim suốt 2 ngày khiến cơ thể uể oải, mỏi mắt và lệch giấc ngủ.'
        ],
        modelSpeech: `When someone is mentally drained after a month of overtime, true recovery requires fresh air and gentle movement rather than more noise or screen glare. For that reason, I strongly recommend Option A: cycling gently and enjoying tea in a quiet botanical park.

First, light outdoor exercise under morning sunlight naturally lowers stress hormones and lifts mood far better than staying indoors. Second, tranquil greenery gives an overworked mind space to breathe and reset without spending much money.

By contrast, spending a whole day shopping at a crowded downtown mall involves loud music, long queues, and impulsive spending, which often leaves people even more exhausted by Sunday evening. Similarly, staying in bed binge-watching shows all weekend might feel tempting on Saturday morning, yet excessive screen time causes eye strain, sluggishness, and disrupted Sunday-night sleep.

All things considered, a peaceful park outing offers the healthiest and most refreshing weekend recharge.`
      },
      part3: {
        centralTopic: 'Regular family meals strengthen both health and relationships',
        nodes: {
          top: 'Encourages nutritious home cooking',
          left: 'Builds open daily communication',
          right: 'Teaches good habits to children',
          ownIdea: '[Your own idea] → Saves household money'
        },
        modelSpeech: `Despite busy modern schedules, gathering around the table for regular family meals remains one of the most valuable daily rituals for both physical health and emotional warmth.

First, home-cooked family dinners are naturally more nutritious than rushed restaurant takeout because parents control oil, sugar, and fresh vegetable portions. Second, sharing a screen-free meal gives family members a dedicated time to talk openly about school, work challenges, and personal joys, preventing emotional distance. Third, children who eat alongside parents and grandparents pick up polite table manners and balanced food preferences by example.

Adding my own point, cooking shared family meals saves significant household expenses compared to ordering separate individual meals online every evening.

To conclude, protecting even four or five family dinners each week nurtures healthier bodies, closer relationships, and smarter household budgets.`,
        followUps: [
          { q: 'Why do many modern urban families eat together less frequently than in the past?', sample: 'Longer commutes, evening extra classes for children, and irregular work shifts make it harder for everyone to arrive home at the same hour.' },
          { q: 'Should smartphones be banned from the dining table during family meals?', sample: 'Yes, setting a friendly rule that everyone keeps phones in another room for thirty minutes encourages genuine eye contact and warmer conversation.' },
          { q: 'How can busy working parents still prepare healthy meals without spending two hours in the kitchen?', sample: 'Planning menus on Sunday, washing vegetables in advance, and sharing simple cooking chores with teenagers cuts weekday cooking down to twenty-five minutes.' }
        ]
      }
    }
  },

  // =========================================================================
  // ĐỀ B2-03: Năng lượng Sạch, Xe Điện Đô thị & Phân loại Rác Tại nguồn
  // =========================================================================
  {
    id: 'b2-03',
    code: 'Đề B2-03',
    level: 'B2',
    targetBand: '6.5 – 8.0 (Bậc 4)',
    title: 'Năng lượng Mặt trời Dân dụng, Xe Điện & Giao thông Xanh',
    themeVi: 'Môi trường & Đô thị Bền vững',
    syllabusNotesVi: [
      'Nghe hiểu B2+: Nắm chính sách ưu đãi môi trường, đối chiếu ưu/nhược điểm trong hội thoại dự án cộng đồng và nhận diện kết luận bài giảng.',
      'Đọc hiểu B2+: Làm quen dạng câu hỏi chèn câu [A][B][C][D] và phân tích nguyên nhân – hệ quả trên văn bản năng lượng tái tạo.',
      'Viết & Nói B2+: Thư kiến nghị gửi nhà trường + Luận Advantages/Disadvantages cân bằng; Nói Part 3 về Phân loại rác tại nguồn.'
    ],
    listening: [
      {
        partLabel: 'Part 1 • Thông báo ngắn (Câu 1–3)',
        recordings: [
          {
            id: 'b203-l1',
            title: 'Announcement 1 — Thu gom rác điện tử tại khu dân cư',
            lines: [
              {
                speaker: 'Announcer',
                en: 'Residents of Greenview District are reminded that our quarterly e-waste collection van will park outside the Community Center this Saturday from 8:00 a.m. to 1:00 p.m. You may drop off old batteries, broken keyboards, and expired lightbulbs free of charge. Large household refrigerators, however, must be scheduled separately for curbside pickup.',
                vi: 'Cư dân Quận Greenview lưu ý xe thu gom rác thải điện tử định kỳ hằng quý sẽ đỗ trước Trung tâm Cộng đồng thứ Bảy này từ 8:00 đến 13:00. Bạn có thể mang pin cũ, bàn phím hỏng và bóng đèn hết hạn hoàn toàn miễn phí. Tuy nhiên, tủ lạnh gia đình cỡ lớn phải đặt lịch thu gom riêng tại nhà.'
              }
            ],
            questions: [
              {
                qNum: 1,
                stem: 'Which item will NOT be accepted at the Saturday collection van?',
                options: ['Used household batteries', 'Broken computer keyboards', 'Large old refrigerators', 'Expired lightbulbs'],
                answer: 2,
                explainVi: 'Tủ lạnh cỡ lớn ("Large household refrigerators") phải đặt lịch thu gom riêng, không nhận tại xe lưu động.'
              }
            ]
          },
          {
            id: 'b203-l2',
            title: 'Announcement 2 — Tuyến xe buýt điện mới đi sân bay',
            lines: [
              {
                speaker: 'Announcer',
                en: 'Starting Monday, Electric Express Bus E09 will connect Downtown Square directly with Terminal 2 every twenty minutes. Passengers paying with the city transit card receive a twenty-percent discount off the standard forty-thousand-dong fare, while students under twenty-two ride for half price.',
                vi: 'Từ thứ Hai, tuyến Xe buýt Điện Nhanh E09 sẽ kết nối trực tiếp Quảng trường Trung tâm với Nhà ga T2 mỗi 20 phút. Hành khách thanh toán bằng thẻ giao thông thành phố được giảm 20% so với giá vé chuẩn 40.000 đồng, trong khi sinh viên dưới 22 tuổi chỉ phải trả nửa giá.'
              }
            ],
            questions: [
              {
                qNum: 2,
                stem: 'How much does a twenty-year-old university student pay to ride Bus E09?',
                options: ['16,000 VND', '20,000 VND', '32,000 VND', '40,000 VND'],
                answer: 1,
                explainVi: 'Giá chuẩn 40.000 VND; sinh viên dưới 22 tuổi đi với nửa giá ("ride for half price") = 20.000 VND.'
              }
            ]
          },
          {
            id: 'b203-l3',
            title: 'Announcement 3 — Cuộc thi Thiết kế Góc Xanh Văn phòng',
            lines: [
              {
                speaker: 'Coordinator',
                en: 'Teams wishing to enter this month’s Eco-Office Challenge must register online before Friday noon. Judges will evaluate electricity savings and paper reduction over thirty days, and the winning department will receive a solar-powered coffee bar plus a donation made in their name to a coastal mangrove nursery.',
                vi: 'Các nhóm muốn tham gia Thử thách Văn phòng Xanh tháng này phải đăng ký trực tuyến trước trưa thứ Sáu. Ban giám khảo đánh giá mức tiết kiệm điện và giảm giấy in trong 30 ngày; phòng ban chiến thắng nhận quầy cà phê chạy điện mặt trời cùng khoản quyên góp mang tên nhóm cho vườn ươm rừng ngập mặn ven biển.'
              }
            ],
            questions: [
              {
                qNum: 3,
                stem: 'What criteria will judges use to pick the winning department?',
                options: [
                  'Number of potted plants bought for desks',
                  'Reductions in power consumption and printed paper over a month',
                  'Hours spent cleaning nearby public streets',
                  'Total number of employees cycling to work'
                ],
                answer: 1,
                explainVi: '"Judges will evaluate electricity savings and paper reduction over thirty days."'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 2 • Hội thoại mở rộng (Câu 4–7)',
        recordings: [
          {
            id: 'b203-l4',
            title: 'Conversation — Đánh giá hệ thống Xe đạp Công cộng quanh khu Đô thị',
            lines: [
              {
                speaker: 'Woman',
                en: 'Have you tried the new city bike-sharing stations along Riverside Boulevard yet? I rode one from the metro exit to my office this morning in under seven minutes.',
                vi: 'Anh đã thử các trạm xe đạp công cộng mới dọc Đại lộ Bờ sông chưa? Sáng nay em đạp từ cửa ga metro tới văn phòng chưa đầy 7 phút.'
              },
              {
                speaker: 'Man',
                en: 'I downloaded the app last week and loved the smooth e-assist bikes. My only frustration was returning the bike near Central Market—all twelve docking slots were full, so I had to pedal two blocks farther to find an empty space.',
                vi: 'Anh tải ứng dụng tuần trước và rất thích mấy chiếc xe trợ lực điện êm ru. Điểm bực duy nhất là lúc trả xe gần Chợ Trung tâm—cả 12 chốt khóa đều kín chỗ nên anh phải đạp thêm 2 dãy phố mới tìm được ô trống.'
              },
              {
                speaker: 'Woman',
                en: 'That happened to my coworker too during the morning rush! Apparently, hundreds of commuters ride downhill into the business district before nine, leaving downtown racks packed while suburban docks sit completely empty.',
                vi: 'Đồng nghiệp em cũng gặp y hệt vào giờ cao điểm sáng! Hình như hàng trăm người cùng đạp hướng vào khu thương mại trước 9 giờ nên giá để xe trung tâm chật cứng còn trạm ngoại ô trống trơn.'
              },
              {
                speaker: 'Man',
                en: 'The operator just announced a clever fix: riders who return a bike from a crowded downtown hub back to an under-supplied station earn five free ride credits. That should rebalance the fleet pretty quickly.',
                vi: 'Đơn vị vận hành vừa công bố giải pháp rất thông minh: người dùng lấy xe từ trạm trung tâm đông đúc trả về trạm thiếu xe sẽ được tặng 5 lượt đi miễn phí. Cách đó chắc sẽ cân bằng lại đội xe rất nhanh.'
              }
            ],
            questions: [
              {
                qNum: 4,
                stem: 'What problem did the man encounter when using the bike-sharing service?',
                options: [
                  'The mobile app failed to unlock the bicycle',
                  'No empty parking slots were available at his destination station',
                  'The electric battery ran out halfway to Central Market',
                  'The rental fee was higher than a taxi ride'
                ],
                answer: 1,
                explainVi: 'Cả 12 chốt khóa gần Chợ Trung tâm đều đầy ("all twelve docking slots were full").'
              },
              {
                qNum: 5,
                stem: 'Why do downtown bike racks overflow before 9:00 a.m.?',
                options: [
                  'Tourists rent bicycles only in suburban neighborhoods',
                  'Maintenance trucks unload broken bikes near Central Market',
                  'Most morning commuters travel in one direction toward the business district',
                  'The city removed half the parking slots for road repairs'
                ],
                answer: 2,
                explainVi: 'Hàng trăm người đi làm cùng di chuyển một chiều vào khu thương mại buổi sáng.'
              },
              {
                qNum: 6,
                stem: 'How is the operator encouraging users to rebalance bicycles?',
                options: [
                  'Charging fines for parking in downtown areas',
                  'Rewarding free ride credits to users who return bikes to low-supply stations',
                  'Closing suburban docks until noon',
                  'Doubling prices during weekday rush hours'
                ],
                answer: 1,
                explainVi: 'Tặng 5 lượt đi miễn phí ("earn five free ride credits") khi đưa xe từ trạm đông về trạm thiếu xe.'
              },
              {
                qNum: 7,
                stem: 'What is the man’s attitude toward the new incentive plan?',
                options: ['Optimistic that it will work', 'Skeptical that riders will care', 'Angry about extra app notifications', 'Indifferent because he bought his own bike'],
                answer: 0,
                explainVi: 'Anh gọi đó là "a clever fix" và tin rằng "That should rebalance the fleet pretty quickly" — thái độ lạc quan.'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 3 • Bài giảng môi trường (Câu 8–12)',
        recordings: [
          {
            id: 'b203-l5',
            title: 'Lecture — Tiết kiệm Điện Thông minh: Hiểu về "Tải Điện Ma" (Phantom Load)',
            lines: [
              {
                speaker: 'Professor',
                en: 'When families try to lower household electricity bills, they usually focus on air conditioners and water heaters—which certainly consume the largest share of power. However, energy auditors consistently uncover a quieter source of waste known as phantom load, or standby power.',
                vi: 'Khi các gia đình muốn giảm hóa đơn tiền điện, họ thường tập trung vào điều hòa và bình nóng lạnh—những thiết bị rõ ràng tiêu thụ tỷ trọng lớn nhất. Tuy nhiên, kiểm toán viên năng lượng liên tục phát hiện một nguồn lãng phí âm thầm gọi là tải điện ma, hay điện chờ.'
              },
              {
                speaker: 'Professor',
                en: 'Modern appliances such as smart televisions, gaming consoles, microwave clocks, and plugged-in phone chargers continue drawing small currents even when switched "off" by remote control. Individually, each gadget draws barely two to five watts; collectively, across twenty household devices running twenty-four hours a day, standby power accounts for five to ten percent of an average residential electricity bill.',
                vi: 'Các thiết bị hiện đại như TV thông minh, máy chơi game, đồng hồ lò vi sóng và củ sạc điện thoại cắm sẵn vẫn rút dòng điện nhỏ ngay cả khi đã tắt bằng điều khiển. Riêng lẻ mỗi món chỉ tốn 2–5 watt; nhưng cộng gộp 20 thiết bị chạy 24/24, điện chờ chiếm tới 5–10% hóa đơn điện hộ gia đình.'
              },
              {
                speaker: 'Professor',
                en: 'Eliminating this waste does not require crawling behind furniture every evening to unplug cords one by one. Grouping entertainment devices onto a single smart power strip with a master switch cuts standby draw cleanly with one press—saving both money and thousands of tons of power-plant emissions across a city.',
                vi: 'Xóa bỏ lãng phí này không đòi hỏi tối nào cũng phải cúi sau tủ rút từng phích cắm. Gom nhóm thiết bị giải trí vào một ổ cắm thông minh có công tắc tổng giúp ngắt điện chờ gọn gàng chỉ bằng một lần bấm—tiết kiệm cả tiền bạc lẫn hàng nghìn tấn phát thải nhà máy điện trên quy mô thành phố.'
              }
            ],
            questions: [
              {
                qNum: 8,
                stem: 'What is "phantom load"?',
                options: [
                  'Sudden electricity surges during summer thunderstorms',
                  'Power quietly consumed by plugged-in devices left in standby mode',
                  'Extra fees charged by utility companies at night',
                  'Energy lost in old copper streetlights'
                ],
                answer: 1,
                explainVi: 'Tải điện ma (phantom load / standby power) là điện năng thiết bị vẫn âm thầm tiêu thụ khi đang cắm nguồn ở chế độ chờ.'
              },
              {
                qNum: 9,
                stem: 'Approximately what share of a typical household electricity bill comes from standby power?',
                options: ['Less than 1 percent', '5 to 10 percent', '25 to 30 percent', 'Nearly 50 percent'],
                answer: 1,
                explainVi: '"standby power accounts for five to ten percent of an average residential electricity bill."'
              },
              {
                qNum: 10,
                stem: 'Why do households often overlook standby electricity waste?',
                options: [
                  'Utility bills hide daytime power usage',
                  'Each individual device draws only a tiny amount of watts on its own',
                  'Remote controls disable all electrical flow completely',
                  'Smart TVs only consume standby power in winter'
                ],
                answer: 1,
                explainVi: 'Mỗi thiết bị riêng lẻ chỉ tiêu thụ 2–5 watt rất nhỏ, nhưng cộng 20 thiết bị suốt 24 giờ lại thành con số đáng kể.'
              },
              {
                qNum: 11,
                stem: 'What practical solution does the professor recommend?',
                options: [
                  'Replacing all televisions with portable tablets',
                  'Unplugging refrigerators every night before bed',
                  'Connecting grouped appliances to a power strip with a master switch',
                  'Installing separate electrical meters in each bedroom'
                ],
                answer: 2,
                explainVi: 'Gom các thiết bị giải trí vào ổ cắm có công tắc tổng ("a single smart power strip with a master switch") để ngắt bằng 1 nút bấm.'
              },
              {
                qNum: 12,
                stem: 'Besides lower household bills, what wider benefit does cutting standby draw provide?',
                options: [
                  'Faster home Wi-Fi upload speeds',
                  'Substantial reductions in city-wide power-plant emissions',
                  'Longer warranty coverage on microwave ovens',
                  'Cooler water temperatures in solar heaters'
                ],
                answer: 1,
                explainVi: '"saving both money and thousands of tons of power-plant emissions across a city."'
              }
            ]
          }
        ]
      }
    ],
    reading: {
      title: 'Rooftop Solar Power: Turning Ordinary Homes into Clean Mini-Generators',
      topicVi: 'Năng lượng Tái tạo & Lưới Điện Phân tán',
      wordCount: 475,
      passageHtml: `
        <p><span class="para-tag">[1]</span> For more than a century, electricity flowed strictly in one direction: generated inside massive coal or hydroelectric plants far outside cities and transmitted over hundreds of kilometers of high-voltage cables to passive consumers. <mark class="ev-mark" data-ev="b203r1">Today, plunging photovoltaic manufacturing costs have disrupted that centralized model, enabling ordinary homeowners, factories, and rural schools to generate clean electricity directly on their own rooftops.</mark></p>

        <p><span class="para-tag">[2]</span> Between 2010 and 2024, the global cost of silicon solar modules dropped by more than eighty-five percent thanks to automated factory scaling and higher cell efficiency. <mark class="ev-mark" data-ev="b203r2">In sun-drenched tropical countries such as Vietnam and Australia, a typical five-kilowatt residential array can pay back its installation expense within four to six years—while panels reliably operate for twenty-five years or longer with minimal routine cleaning.</mark> Furthermore, rooftop panels shade corrugated roofs directly underneath, <mark class="ev-mark" data-ev="b203r3">trimming</mark> indoor afternoon temperatures and reducing air-conditioning loads simultaneously.</p>

        <p><span class="para-tag">[3]</span> Rapid rooftop adoption also reshapes how utility engineers manage municipal power grids. <span class="ins-marker">[A]</span> <mark class="ev-mark" data-ev="b203r4">At noon on clear sunny days, thousands of homes simultaneously feed surplus electricity back into neighborhood distribution lines, relieving strain during midday commercial peaks.</mark> <span class="ins-marker">[B]</span> <mark class="ev-mark" data-ev="b203r5">When the sun sets around 6:00 p.m., however, solar generation drops abruptly to zero just as families arrive home, switch on kitchen stoves, and power up cooling units.</mark> <span class="ins-marker">[C]</span> Utility planners call this steep evening surge the "duck curve" because the resulting demand graph resembles a duck’s arching neck. <span class="ins-marker">[D]</span></p>

        <p><span class="para-tag">[4]</span> Bridging that evening gap no longer relies purely on burning backup natural gas. <mark class="ev-mark" data-ev="b203r7">Rapid advances in lithium-iron-phosphate (LFP) home batteries allow households to store excess midday sunshine and discharge <mark class="ev-mark" data-ev="b203r6">it</mark> seamlessly between 6:00 p.m. and 10:00 p.m.</mark> Meanwhile, "time-of-use" electricity tariffs reward families for running washing machines or charging electric scooters around midday when solar power is abundant and inexpensive.</p>

        <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="b203r8">Admittedly, upfront financing still bars lower-income tenants who rent apartments rather than own sunny roofs from enjoying direct savings.</mark> <mark class="ev-mark" data-ev="b203r9">To ensure an equitable energy transition, several cities now pioneer "community solar gardens," allowing apartment residents to subscribe to shared panels mounted on public school roofs and receive proportional credits on their monthly utility bills.</mark> <mark class="ev-mark" data-ev="b203r10">Paired with smart storage and inclusive policies, decentralized solar transforms everyday citizens from passive ratepayers into active partners in climate resilience.</mark></p>
      `,
      questions: [
        {
          id: 'b203r1', qNum: 1, type: 'Main Idea',
          stem: 'How is rooftop solar changing the traditional electricity system described in paragraph 1?',
          options: [
            'It requires building taller high-voltage transmission towers across cities',
            'It allows homes and local buildings to produce clean power instead of relying solely on distant plants',
            'It eliminates the need for electric wires inside neighborhoods',
            'It doubles electricity prices for industrial factories'
          ],
          answer: 1, evidenceId: 'b203r1',
          explainVi: 'Thay vì điện đi một chiều từ nhà máy xa tới người tiêu dùng thụ động, điện mặt trời áp mái biến hộ gia đình và trường học thành điểm phát điện sạch tại chỗ.'
        },
        {
          id: 'b203r2', qNum: 2, type: 'Detail',
          stem: 'In sunny countries like Vietnam, how long does a typical residential solar setup take to recover its installation cost?',
          options: ['About one year', 'Four to six years', 'Fifteen to twenty years', 'Over twenty-five years'],
          answer: 1, evidenceId: 'b203r2',
          explainVi: '"pay back its installation expense within four to six years—while panels reliably operate for twenty-five years or longer."'
        },
        {
          id: 'b203r3', qNum: 3, type: 'Vocab',
          stem: 'The word "trimming" in paragraph 2 is closest in meaning to ______.',
          options: ['reducing', 'measuring', 'doubling', 'ignoring'],
          answer: 0, evidenceId: 'b203r3',
          explainVi: '"trimming indoor afternoon temperatures" = cắt giảm / hạ nhiệt độ trong nhà buổi chiều = "reducing".'
        },
        {
          id: 'b203r4', qNum: 4, type: 'Detail',
          stem: 'What helpful role do rooftop solar homes play at noon on sunny days?',
          options: [
            'They disconnect completely from municipal power lines',
            'They supply extra electricity to neighborhood grids during midday demand',
            'They store cold rainwater underneath solar frames',
            'They shut down commercial air conditioners automatically'
          ],
          answer: 1, evidenceId: 'b203r4',
          explainVi: 'Trưa nắng, hàng nghìn mái nhà phát điện dư lên lưới phân phối khu vực, giảm áp lực giờ cao điểm thương mại ban ngày.'
        },
        {
          id: 'b203r5', qNum: 5, type: 'Detail',
          stem: 'Why does the "duck curve" challenge occur around 6:00 p.m.?',
          options: [
            'Solar panels overheat and break at sunset',
            'Solar output falls to zero right as residential evening electricity demand surges',
            'Factories increase heavy machinery shifts after 6:00 p.m.',
            'Wind speeds disappear completely at dusk'
          ],
          answer: 1, evidenceId: 'b203r5',
          explainVi: 'Lúc 18:00 mặt trời lặn khiến điện mặt trời rơi về 0 đúng lúc các gia đình về nhà bật bếp và điều hòa.'
        },
        {
          id: 'b203r6', qNum: 6, type: 'Reference',
          stem: 'The word "it" in paragraph 4 refers to ______.',
          options: ['backup natural gas', 'excess midday sunshine (stored solar energy)', 'a washing machine', 'an electric scooter'],
          answer: 1, evidenceId: 'b203r6',
          explainVi: '"store excess midday sunshine and discharge it seamlessly between 6:00 p.m. and 10:00 p.m."'
        },
        {
          id: 'b203r7', qNum: 7, type: 'Insertion',
          stem: 'In which position — [A], [B], [C], or [D] — in paragraph 3 would the following sentence best fit?\n"Yet this sunny midday abundance creates a sharp balancing challenge just a few hours later."',
          options: ['[A]', '[B]', '[C]', '[D]'],
          answer: 1, evidenceId: 'b203r5',
          explainVi: 'Trước [B] nói về nguồn điện dư dồi dào buổi trưa nắng; câu cần chèn chuyển mạch bằng "Yet this sunny midday abundance creates a sharp balancing challenge..." dẫn thẳng sang câu ngay sau [B] giải thích cảnh 6:00 p.m. mặt trời lặn.'
        },
        {
          id: 'b203r8', qNum: 8, type: 'Detail',
          stem: 'Who currently struggles to benefit directly from private rooftop solar installations?',
          options: [
            'Suburban factory owners with large metal roofs',
            'Lower-income residents who rent apartments without private roof access',
            'Utility engineers operating natural gas turbines',
            'Electric scooter manufacturers'
          ],
          answer: 1, evidenceId: 'b203r8',
          explainVi: 'Chi phí ban đầu và việc thuê chung cư không có mái riêng khiến nhóm người thuê nhà thu nhập thấp khó hưởng lợi trực tiếp.'
        },
        {
          id: 'b203r9', qNum: 9, type: 'Detail',
          stem: 'How do "community solar gardens" include apartment renters?',
          options: [
            'By giving away free batteries to every tenant',
            'By letting renters subscribe to shared panels on public buildings for monthly bill credits',
            'By forcing landlords to cut apartment rents in half',
            'By installing tiny panels inside apartment windows'
          ],
          answer: 1, evidenceId: 'b203r9',
          explainVi: 'Cư dân chung cư đăng ký cổ phần điện mặt trời chung trên mái trường học công và được khấu trừ tương ứng trên hóa đơn điện hằng tháng.'
        },
        {
          id: 'b203r10', qNum: 10, type: 'Inference',
          stem: 'What does the author imply in the concluding sentence?',
          options: [
            'Ordinary citizens can actively contribute to clean-energy resilience when supportive storage and policies exist',
            'Central power stations will be demolished within two years',
            'Solar panels only work effectively in Australia and Europe',
            'Home batteries are too expensive to ever gain popularity'
          ],
          answer: 0, evidenceId: 'b203r10',
          explainVi: 'Câu kết nhấn mạnh khi kết hợp lưu trữ thông minh và chính sách bao trùm, người dân chuyển từ khách hàng thụ động thành đối tác chủ động chống biến đổi khí hậu.'
        }
      ]
    },
    writing: {
      task1: {
        register: 'Thư trang trọng kiến nghị (Formal Letter • ≥120 từ • 1/3 điểm)',
        title: 'Đề xuất mở tuyến xe buýt trung chuyển xanh từ ga tàu điện vào trường Đại học',
        promptEn: `Your university campus sits two kilometers from the nearest elevated metro station, forcing hundreds of students to ride petrol motorbikes or walk along a hot, unshaded road every morning.

Write a formal letter to the University Vice-President for Operations. In your letter, you should:
• explain the daily commuting difficulties students currently face;
• propose launching a low-cost electric shuttle bus linking the metro station to campus;
• highlight two benefits this service would bring to the university.`,
        outlineVi: [
          'Mở thư: Nêu tư cách đại diện sinh viên viết thư đề xuất cải thiện giao thông xanh cho trường.',
          'Thân thư 1: Nêu khó khăn thực tế (cách ga metro 2 km, nắng nóng, thiếu vỉa hè che mát khiến sinh viên vẫn phải đi xe máy xăng và kẹt cổng trường giờ vào lớp).',
          'Thân thư 2: Đề xuất tuyến xe buýt điện trung chuyển giá ưu đãi sinh viên chạy 10 phút/chuyến + nêu 2 lợi ích (giảm khí thải/ùn tắc bãi xe & hỗ trợ mục tiêu Đại học Xanh).',
          'Kết thư: Mong được trao đổi chi tiết cùng Hội sinh viên + Yours faithfully.'
        ],
        phrases: [
          'I am writing on behalf of fellow undergraduates to respectfully propose...',
          'At present, the two-kilometer stretch between the metro station and our campus...',
          'Introducing a frequent electric shuttle bus would deliver two clear benefits.',
          'Not only would it relieve morning congestion at the main gate, but it would also...',
          'I would welcome the opportunity to discuss a pilot schedule with your office.'
        ],
        modelEn: `Dear Vice-President for Operations,

I am writing on behalf of a group of commuting undergraduates to respectfully propose an electric shuttle bus service linking Riverside Metro Station with our main university campus.

Currently, although the metro offers fast transit across the city, the final two-kilometer road to campus lacks shaded footpaths and becomes scorching hot by mid-morning. As a result, hundreds of students abandon public transit and ride petrol motorbikes instead, causing severe traffic jams and overcrowded parking lots right before 8:00 a.m. lectures.

Launching two electric minibuses running every ten minutes during peak hours—funded through a modest monthly student pass—would bring two major benefits. First, it would significantly cut noise, exhaust fumes, and parking congestion around our lecture halls. Second, convenient metro connectivity would actively advance our university’s Green Campus commitment while ensuring students arrive on time safely in rainy weather.

Our Student Union would be delighted to assist with a ridership survey to help plan the timetable. Thank you very much for considering this proposal.

Yours faithfully,
Huy Nguyen`,
        rubricVi: 'Đạt chuẩn B2+ (7.5–8.0): Lập luận thực tế, có đề xuất phương án tài chính hợp lý (vé tháng ưu đãi + khảo sát Hội sinh viên), ~180 từ.'
      },
      task2: {
        essayType: 'Lợi ích & Bất cập (Advantages & Disadvantages • ≥250 từ • 2/3 điểm)',
        title: 'Khuyến khích người dân chuyển sang xe điện tại các thành phố lớn',
        promptEn: `Many municipal governments are offering tax discounts and free parking to encourage residents to switch from petrol motorbikes and cars to electric vehicles (EVs).

Discuss the advantages and disadvantages of rapidly expanding electric vehicle use in large cities. Write at least 250 words.`,
        outlineVi: [
          'Mở bài: Giới thiệu xu hướng trợ giá xe điện đô thị + Nêu rõ bài viết phân tích cả lợi ích rõ rệt về không khí lẫn những thách thức hạ tầng cần giải quyết.',
          'Thân bài 1 — Lợi ích (Advantages): (1) Loại bỏ hoàn toàn khí thải ống xả trực tiếp và giảm tiếng ồn nội đô (bảo vệ hô hấp người dân); (2) Chi phí sạc điện và bảo dưỡng thấp hơn đáng kể so với xăng dầu về dài hạn.',
          'Thân bài 2 — Bất cập (Disadvantages): (1) Áp lực lên hạ tầng trạm sạc an toàn tại chung cư cũ và lưới điện giờ cao điểm tối; (2) Thách thức tái chế pin lithium hết vòng đời và thực tế là xe điện cá nhân vẫn gây tắc đường nếu không đi kèm tàu điện/xe buýt.',
          'Kết bài: Khẳng định xe điện mang lại lợi ích môi trường lớn nếu kết hợp đồng bộ quy chuẩn trạm sạc, tái chế pin và giao thông công cộng.'
        ],
        phrases: [
          'In response to worsening urban air quality, city authorities are actively promoting...',
          'On the positive side, electric mobility delivers immediate improvements in...',
          'In addition to cleaner air, owners benefit from lower running costs...',
          'Nevertheless, rapid electrification also brings practical drawbacks that planners must address.',
          'In summary, while electric vehicles offer vital health benefits, they work best alongside...'
        ],
        modelEn: `As urban air pollution reaches hazardous levels across major Asian metropolises, municipal governments are actively encouraging citizens to replace petrol motorbikes and cars with electric vehicles. While this transition offers undeniable environmental and financial benefits, rapid electrification also presents infrastructure and ecological challenges that deserve careful planning.

On the positive side, switching to electric vehicles produces immediate improvements in street-level air quality and acoustic comfort. Because electric motors emit zero tailpipe fumes, dense residential avenues experience sharp reductions in fine particulate dust and respiratory irritation, especially among children and elderly pedestrians. In addition, electric vehicles contain far fewer moving mechanical parts than combustion engines, translating into lower routine maintenance costs and quieter urban commutes. When powered increasingly by solar and wind electricity, their lifetime carbon footprint drops far below that of petrol transport.

Nevertheless, expanding electric fleets at high speed involves notable drawbacks. Foremost is charging infrastructure: millions of urban residents live in older apartment blocks or narrow alleys where safe, standardized charging stations remain scarce, raising fire-safety anxieties if low-quality batteries are charged indoors overnight. Furthermore, recycling millions of spent lithium batteries responsibly requires costly industrial facilities to prevent soil contamination. Finally, replacing every petrol car with an electric car still leaves downtown traffic gridlock unresolved unless cities simultaneously invest in public rail and bus networks.

In conclusion, electric vehicles bring major gains in cleaner air, quieter streets, and lower operating expenses. To maximize these advantages without creating new battery or grid bottlenecks, governments must pair purchase incentives with safe public charging standards, battery recycling laws, and accessible mass transit.`,
        rubricVi: 'Đạt chuẩn B2+ (8.0): Nhìn nhận thấu đáo cả lợi ích lẫn điểm mù thực tế tại đô thị Việt Nam (chung cư cũ sạc pin, tái chế pin, kẹt xe vẫn còn nếu không có metro), ~280 từ.'
      }
    },
    speaking: {
      part1: [
        {
          topicEn: 'Let’s talk about weather and seasons.',
          questions: [
            { q: 'Which season of the year do you enjoy most in Vietnam?', sample: 'I love autumn in Hanoi most because the air turns crisp and dry, the sunlight feels gentle, and walking outdoors becomes truly enjoyable.' },
            { q: 'How does extremely hot summer weather affect your daily routine?', sample: 'During summer heatwaves, I shift my outdoor jogging to 5:30 a.m. and try to stay hydrated throughout the afternoon to avoid fatigue.' },
            { q: 'Have you noticed any changes in local weather patterns over recent years?', sample: 'Yes, summer heatwaves seem to last longer and sudden heavy downpours flood low-lying streets more frequently than when I was a child.' }
          ]
        },
        {
          topicEn: 'Now, let’s talk about public transportation.',
          questions: [
            { q: 'What kind of public transport is most common where you live?', sample: 'Public buses are the most widespread network right now, and electric bus lines plus elevated metro trains are rapidly gaining popularity.' },
            { q: 'What do you like or dislike about riding public buses?', sample: 'I appreciate the affordable fares and air conditioning on newer electric buses, though unpredictable waiting times during traffic jams can still be frustrating.' },
            { q: 'Do you think young people will buy fewer private cars in the future?', sample: 'If metro lines cover more districts reliably, many young urbanites will gladly choose public transit and ride-hailing over the cost of owning and parking a car.' }
          ]
        }
      ],
      part2: {
        situationEn: 'Your neighborhood committee received a small community grant to improve environmental cleanliness in your ward. Three ideas are being debated:',
        options: [
          { label: 'Option A', text: 'Placing color-coded recycling bins with clear illustrated signs on every street corner' },
          { label: 'Option B', text: 'Hiring extra cleaning workers to sweep streets twice a day' },
          { label: 'Option C', text: 'Organizing a one-day environmental poster competition for local children' }
        ],
        frameworkVi: [
          'Chọn Option A (Lắp đặt thùng rác phân loại có mã màu & hướng dẫn minh họa trực quan ở các góc phố).',
          '2 lợi ích: Tạo hạ tầng bền vững giúp cư dân hình thành thói quen phân loại hằng ngày; giúp đơn vị thu gom tái chế hiệu quả và giữ vỉa hè sạch gọn liên tục.',
          'Phản biện B & C: Thuê thêm công nhân quét dọn chỉ xử lý phần ngọn và hết quỹ tài trợ sẽ dừng; thi vẽ tranh 1 ngày vui vẻ nhưng không giải quyết tình trạng thiếu thùng rác thực tế.'
        ],
        modelSpeech: `To make the smartest long-term use of a limited community environmental grant, I firmly believe Option A—installing color-coded recycling bins with clear visual labels on street corners—is the best choice.

First, providing accessible bins solves the practical obstacle behind littering and mixed waste. When residents see clean, clearly illustrated bins for organic waste and recyclables right along their walking routes, sorting rubbish becomes an effortless daily habit. Second, sturdy bins are a durable physical investment that keeps serving the entire neighborhood for years.

Looking at the other two options, hiring extra street sweepers only cleans up messes after people litter, and once the small grant runs out, the extra staff cannot be maintained. As for a one-day children’s poster contest, while it raises cheerful awareness, awareness alone cannot keep streets clean if pedestrians still have nowhere to throw bottles properly.

Therefore, color-coded community recycling bins offer the most practical and lasting impact.`
      },
      part3: {
        centralTopic: 'Sorting household waste at the source brings lasting environmental gains',
        nodes: {
          top: 'Increases recycling rates',
          left: 'Cuts landfill overflow',
          right: 'Produces organic compost',
          ownIdea: '[Your own idea] → Educates eco-conscious habits for kids'
        },
        modelSpeech: `Separating household waste at the source—dividing organic kitchen scraps from clean plastics, paper, and hazardous batteries—is a foundational step toward cleaner modern cities.

First, source sorting dramatically boosts recycling quality. When paper and plastic bottles stay clean instead of getting soaked in food waste, recycling plants can turn them into valuable new materials cheaply. Second, separating waste shrinks the massive volume of rubbish dumped into overcrowded landfills, preventing toxic leachate from polluting groundwater. Third, sorted organic scraps can be converted into rich agricultural compost or clean biogas rather than releasing methane gas.

Adding my own perspective, daily sorting at home serves as the most practical environmental lesson for children, teaching them accountability for what they consume.

In conclusion, when households sort waste properly and cities match it with synchronized collection trucks, everyone benefits from cleaner air, soil, and neighborhoods.`,
        followUps: [
          { q: 'Why do many households still hesitate to sort waste even when they care about the environment?', sample: 'Many residents feel discouraged when they carefully separate bags at home, only to watch collection trucks toss all bags back into a single mixed compartment.' },
          { q: 'Should cities fine families who refuse to follow waste-sorting rules?', sample: 'Gentle rewards—like lower collection fees for sorted recyclables—combined with clear education should come first, followed by modest fines only once separate collection trucks operate reliably.' },
          { q: 'What role should supermarkets play in reducing household packaging waste?', sample: 'Supermarkets can replace single-use foam trays with paper wraps, offer refill stations for detergents, and reward shoppers who bring reusable cloth bags.' }
        ]
      }
    }
  }
];


// V2: original supplementary reading passage, draft for review.
(function () {
  const exam = window.VSTEP_EXAMS_B2.find(e => e.id === 'b2-01');
  if (!exam) return;
  exam.reading = [exam.reading, {
  "title": "Learning through Repair",
  "topicVi": "Giáo dục thực hành và cộng đồng sinh viên",
  "wordCount": 449,
  "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"b201repairp1\">At the beginning of the autumn term, a university in the fictional town of Mereton introduced a repair workshop in an unused room beside its library. Students had previously complained that replacing small household appliances was expensive, particularly for those living on a limited budget. The organisers did not intend to establish a commercial repair service. Instead, they wanted to give students enough practical knowledge to decide whether a damaged object could be restored safely, or whether professional assistance was necessary. Attendance was free, but participants had to reserve a place because the room could accommodate only twelve people at a time.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"b201repairp2\">During the first month, volunteers concentrated on simple tasks such as sewing torn bags, tightening loose bicycle fittings and replacing worn buttons. Electrical equipment was accepted only for visual inspection, and any item suspected of having damaged wiring was referred to a qualified technician. This restriction initially disappointed some visitors, who had expected the workshop to fix everything. However, the organisers argued that demonstrating the limits of amateur repair was just as important as teaching practical skills. They also refused to guarantee that every object would leave the room in working order.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"b201repairp3\">An unexpected benefit emerged when students from different academic departments began working together. Engineering students could explain how a mechanism operated, while design students sometimes suggested ways of adapting an existing object for a different purpose. Neither group possessed all the relevant knowledge. Rather than assigning each visitor a permanent mentor, the volunteers encouraged participants to exchange advice whenever they recognised a problem they had encountered before. This flexible arrangement helped newcomers feel that they could contribute even when they lacked formal qualifications.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"b201repairp4\">The university initially evaluated the scheme by counting the number of repaired objects. After several weeks, the coordinator questioned whether this measure captured its educational value. A student who learned to identify a dangerous defect, for instance, might leave with an unusable appliance but make a better decision about purchasing or repairing equipment in the future. The evaluation therefore began to include short interviews about confidence and decision-making. The interviews also revealed that some participants had returned to help others, rather than to repair their own belongings.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"b201repairp5\">Despite these encouraging observations, expansion remained uncertain. A larger room would allow more participants to attend, but it could also make individual supervision harder. The coordinator proposed training additional volunteers before increasing capacity, arguing that a workshop should not sacrifice its educational character in pursuit of impressive attendance figures. The proposal was accepted for the following term. For the time being, the project remained small, and its organisers viewed its modest scale as an opportunity to refine their approach rather than as evidence of failure.</mark></p>",
  "questions": [
    {
      "id": "b201r11",
      "qNum": 11,
      "type": "Main idea",
      "stem": "What is the passage mainly about?",
      "options": [
        "A university's attempt to establish a profitable repair company",
        "The educational development of a small university repair workshop",
        "The reasons students should replace old appliances",
        "A disagreement between university academic departments"
      ],
      "answer": 1,
      "evidenceId": "b201repairp1",
      "explainVi": "Toàn bài mô tả mục tiêu giáo dục, hoạt động, đánh giá và kế hoạch phát triển của xưởng sửa chữa."
    },
    {
      "id": "b201r12",
      "qNum": 12,
      "type": "Detail",
      "stem": "Why were participants required to reserve a place?",
      "options": [
        "The workshop charged different prices for different repairs",
        "Only engineering students could attend",
        "The room had limited capacity",
        "The library needed to record students' examination results"
      ],
      "answer": 2,
      "evidenceId": "b201repairp1",
      "explainVi": "Phòng chỉ chứa được 12 người cùng lúc."
    },
    {
      "id": "b201r13",
      "qNum": 13,
      "type": "Detail",
      "stem": "What happened to items that might have damaged wiring?",
      "options": [
        "Students replaced the wiring themselves",
        "They were automatically thrown away",
        "Volunteers guaranteed a complete repair",
        "They were referred to a qualified technician"
      ],
      "answer": 3,
      "evidenceId": "b201repairp2",
      "explainVi": "Thiết bị nghi hỏng dây điện được chuyển cho kỹ thuật viên đủ chuyên môn."
    },
    {
      "id": "b201r14",
      "qNum": 14,
      "type": "Inference",
      "stem": "What does the policy on electrical equipment suggest?",
      "options": [
        "Safety and awareness of limitations were priorities",
        "The organisers believed electrical appliances were never repairable",
        "The organisers were unwilling to teach practical skills",
        "The workshop was designed mainly for professional electricians"
      ],
      "answer": 0,
      "evidenceId": "b201repairp2",
      "explainVi": "Việc giới hạn kiểm tra và chuyển chuyên gia cho thấy an toàn được ưu tiên."
    },
    {
      "id": "b201r15",
      "qNum": 15,
      "type": "Vocabulary",
      "stem": "The word 'possessed' in paragraph 3 is closest in meaning to:",
      "options": [
        "borrowed",
        "had",
        "rejected",
        "required"
      ],
      "answer": 1,
      "evidenceId": "b201repairp3",
      "explainVi": "Possessed trong ngữ cảnh này nghĩa là có, sở hữu kiến thức."
    },
    {
      "id": "b201r16",
      "qNum": 16,
      "type": "Detail",
      "stem": "How did volunteers encourage students to support one another?",
      "options": [
        "By assigning every student a permanent mentor",
        "By separating participants according to their academic departments",
        "By asking students to share advice when they recognised familiar problems",
        "By requiring everyone to obtain a formal qualification first"
      ],
      "answer": 2,
      "evidenceId": "b201repairp3",
      "explainVi": "Người tham gia được khuyến khích chia sẻ kinh nghiệm khi nhận ra vấn đề quen thuộc."
    },
    {
      "id": "b201r17",
      "qNum": 17,
      "type": "Purpose",
      "stem": "Why does the author mention a student leaving with an unusable appliance?",
      "options": [
        "To show that interviews are unreliable",
        "To suggest the workshop should stop accepting appliances",
        "To argue that students dislike practical education",
        "To illustrate why successful repairs alone are an inadequate measure"
      ],
      "answer": 3,
      "evidenceId": "b201repairp4",
      "explainVi": "Ví dụ cho thấy giá trị học tập có thể xuất hiện ngay cả khi đồ vật chưa sửa được."
    },
    {
      "id": "b201r18",
      "qNum": 18,
      "type": "Reference",
      "stem": "In paragraph 4, 'its educational value' refers to the educational value of:",
      "options": [
        "the repair scheme",
        "the appliance",
        "the number of objects",
        "the coordinator's interview"
      ],
      "answer": 0,
      "evidenceId": "b201repairp4",
      "explainVi": "Its quy chiếu đến the scheme ở câu đầu đoạn."
    },
    {
      "id": "b201r19",
      "qNum": 19,
      "type": "Detail",
      "stem": "What did the coordinator recommend before increasing capacity?",
      "options": [
        "Charging an entrance fee",
        "Training more volunteers",
        "Ending individual supervision",
        "Moving the project outside the university"
      ],
      "answer": 1,
      "evidenceId": "b201repairp5",
      "explainVi": "Đề xuất đào tạo thêm tình nguyện viên trước khi mở rộng."
    },
    {
      "id": "b201r20",
      "qNum": 20,
      "type": "Attitude",
      "stem": "Which best describes the organisers' attitude towards the project's small size?",
      "options": [
        "Embarrassed and unwilling to continue",
        "Indifferent to educational outcomes",
        "Constructive and cautious about expansion",
        "Convinced that further evaluation was unnecessary"
      ],
      "answer": 2,
      "evidenceId": "b201repairp5",
      "explainVi": "Họ xem quy mô nhỏ là cơ hội hoàn thiện phương pháp và thận trọng trước khi mở rộng."
    }
  ]
}];
})();

// A second talk for the library and learning exam.
{
  const part = window.VSTEP_EXAMS_B2[0].listening[2];
  part.partLabel = 'Part 3 • Bài nói';
  part.recordings.push({
    id: 'b201-l6',
    title: 'Talk — Who gets a quiet desk?',
    lines: [{
      speaker: 'Librarian',
      en: "At nine each morning our booking screen used to show every quiet desk as taken. Yet when I walked upstairs at ten, several chairs were empty. My first thought was to buy more desks. Then a colleague asked me to count people as well as reservations. For a week I did both, and the gap was largest on rainy mornings. Students who missed a bus had no easy way to release their seats. We tried a small change. Your confirmation email now contains a link that gives the desk back with one tap. There is no penalty for using it. We also keep two desks off the booking screen for people who walk in. At first I worried the change had failed: our number of advance reservations actually fell. But the number of hours people spent at the desks rose. That second figure is the one we now report. One problem remains. A student who relies on a screen reader told us the link just says 'here'. Next week she will try a clearer version before we send it to everyone.",
      vi: "Trước đây cứ chín giờ sáng, màn hình báo tất cả bàn học yên tĩnh đã có người đặt. Vậy mà lúc tôi lên lầu vào mười giờ, vài ghế vẫn trống. Ban đầu tôi định mua thêm bàn. Một đồng nghiệp đề nghị đếm cả người ngồi lẫn lượt đặt. Tôi làm vậy suốt một tuần và thấy chênh lệch lớn nhất vào những sáng mưa. Sinh viên lỡ xe buýt khó trả lại chỗ. Chúng tôi thử thêm vào email xác nhận một liên kết cho phép trả bàn bằng một lần chạm, không bị phạt. Hai bàn được dành cho người đến trực tiếp. Ban đầu tôi lo thay đổi đã thất bại vì số lượt đặt trước giảm. Tuy nhiên, tổng số giờ bàn có người ngồi tăng. Đó là số liệu chúng tôi báo cáo hiện nay. Một sinh viên dùng trình đọc màn hình cho biết liên kết chỉ ghi ‘ở đây’. Tuần sau cô ấy sẽ thử phiên bản có nhãn rõ hơn trước khi chúng tôi gửi cho mọi người."
    }],
    questions: [
      {qNum:13, stem:'What first made the librarian question the booking figures?', options:['Students asked for longer sessions.','She saw vacant chairs despite a fully booked screen.','The upstairs room opened late.','A colleague found duplicate emails.'],answer:1,explainVi:'Lúc chín giờ hệ thống báo kín chỗ, nhưng lúc mười giờ người nói vẫn thấy ghế trống.'},
      {qNum:14, stem:'What did the colleague suggest measuring alongside reservations?', options:['Bus delays','Rainfall','Actual desk use','Requests for new chairs'],answer:2,explainVi:'Cụm “count people as well as reservations” chỉ việc đếm người thực sự ngồi học.'},
      {qNum:15, stem:'How can a student free a reserved desk after missing the bus?', options:['Use the link in the confirmation message.','Ask a walk-in visitor to sign in.','Wait for the morning count.','Pay a small cancellation charge.'],answer:0,explainVi:'Email xác nhận có liên kết trả bàn bằng một lần chạm, miễn phí.'},
      {qNum:16, stem:'Why did the librarian revise her first impression of the trial?', options:['Rain stopped during the second week.','Advance bookings recovered.','Two extra desks were purchased.','People spent more hours at the desks.'],answer:3,explainVi:'Dù lượt đặt trước giảm, số giờ bàn thực sự có người sử dụng lại tăng.'},
      {qNum:17, stem:'What will the student help test next week?', options:['A booking limit for wet days','Wording that identifies the purpose of a link','A new floor plan for walk-in visitors','An automatic reminder to catch the bus'],answer:1,explainVi:'Trình đọc màn hình chỉ đọc “here”, nên sinh viên sẽ thử phiên bản ghi rõ chức năng của liên kết.'}
    ]
  });
}

{
  const parts = window.VSTEP_EXAMS_B2[0].listening;
  let number = 18;
  function add(part, slug, title, lines, items) {
    parts[part].recordings.push({
      id: 'b201-' + slug, title,
      lines: lines.map(([speaker,en,vi]) => ({speaker,en,vi})),
      questions: items.map(([stem,options,answer,explainVi]) => ({qNum:number++,stem,options,answer,explainVi}))
    });
  }
  parts[0].partLabel = 'Part 1 • Thông báo ngắn';
  parts[1].partLabel = 'Part 2 • Hội thoại';
  add(0,'prints','Collecting prints',[['Assistant','If your print job says complete but the tray is empty, please check the shelf behind reception. We move unclaimed work there at lunchtime. Sending the same file again will charge your account twice.','Nếu máy báo in xong mà khay trống, hãy xem kệ sau quầy. Buổi trưa chúng tôi chuyển bản in chưa nhận lên đó. Gửi lại tệp sẽ bị tính phí lần hai.']],[
    ['Where should students look for prints moved at midday?',['Inside the printer','On the shelf behind reception','At the accounts office','Beside the lunch counter'],1,'Nhân viên nói rõ “shelf behind reception” là nơi cất bản in chưa nhận.']]);
  add(0,'keys','Returning a workshop key',[['Tutor','Tomorrow the porter leaves before our workshop finishes. Instead of handing the key to him as usual, slide it through the slot in the blue door. That door is beside the lifts, not beside the workshop.','Ngày mai bác bảo vệ về trước khi buổi thực hành kết thúc. Thay vì đưa chìa cho bác như thường lệ, hãy bỏ qua khe ở cánh cửa xanh cạnh thang máy, không phải cạnh xưởng.']],[
    ['How should the last participant return the key tomorrow?',['Leave it in the workshop lock','Hand it to the porter','Place it in the lift','Drop it through the blue door'],3,'Bảo vệ về sớm nên dùng khe ở cửa xanh cạnh thang máy.']]);
  add(0,'maps','A walk along the canal',[['Guide','The map in your welcome pack shows a footbridge half way along the route. It is open again, so the walk will go ahead. The muddy path after it is another matter. Please wear shoes you can wash.','Cầu đi bộ giữa tuyến đã mở lại nên chuyến đi vẫn diễn ra. Tuy nhiên, đoạn đường sau cầu nhiều bùn. Hãy mang giày có thể giặt được.']],[
    ['What does the guide advise walkers to do?',['Choose washable footwear','Bring a replacement map','Avoid the footbridge','Wait for a new walking date'],0,'Lời dặn về giày xuất phát từ đoạn đường bùn sau cầu.']]);
  add(0,'captions','Film society screening',[['Host','Our guest director is joining us by video after the film. Although the film has English subtitles, her interview will not. If you miss something she says, write it on the card at your seat and our host will ask her to repeat it.','Đạo diễn sẽ tham gia qua video sau phim. Phim có phụ đề tiếng Anh, còn phỏng vấn thì không. Nếu nghe chưa rõ, hãy viết lên tấm thẻ tại ghế để người dẫn yêu cầu đạo diễn nhắc lại.']],[
    ['What is the card at each seat for?',['Voting for a film','Ordering a subtitled copy','Requesting clarification','Choosing an interview time'],2,'Khán giả ghi phần nghe chưa rõ để người dẫn nhờ đạo diễn nhắc lại.']]);
  add(0,'seed','Seed library',[['Volunteer','You can take seeds home today without bringing any in exchange. We do ask you to tell us later which varieties survived on your balcony. A photo is welcome, but a short note is enough.','Hôm nay bạn có thể mang hạt giống về mà không cần đổi hạt khác. Sau đó hãy báo giống nào sống được trên ban công. Có thể gửi ảnh, nhưng một ghi chú ngắn là đủ.']],[
    ['What do volunteers want from people who take seeds?',['An equal number of seeds','News about which varieties grew','A photograph before planting','Payment for balcony space'],1,'Người nhận cần báo lại giống nào sống được; ảnh chỉ là tùy chọn.']]);
  add(1,'voices','Recording the market',[['Mai','For our market exhibition I recorded ten stallholders. I planned to play all their stories through one speaker at the entrance.','Cho triển lãm về chợ, mình đã thu lời kể của mười tiểu thương. Mình định phát tất cả qua một loa ở lối vào.'],['Ben','I tried listening there yesterday. Every time the doors opened, a delivery trolley drowned out the voices. Could visitors borrow headphones?','Hôm qua mình nghe thử ở đó. Mỗi lần cửa mở, tiếng xe đẩy hàng át hết lời kể. Có thể cho khách mượn tai nghe chăng?'],['Mai','Perhaps, but we would need someone to collect them. The pottery room has a quiet bench and already has a listening station. We could move the stories there.','Có thể, nhưng phải có người thu lại. Phòng đồ gốm có ghế yên tĩnh và trạm nghe sẵn rồi. Mình có thể chuyển chuyện kể vào đó.'],['Ben','Good. And ten recordings in a row is a lot. Could people choose one by looking at a photograph of a stall?','Hay đấy. Nghe liền mười bản khá dài. Liệu khách có thể chọn một bản qua ảnh quầy hàng không?'],['Mai','Yes, provided the sellers agree to the photos. Their forms only covered sound. I will take prints to the market on Friday so they can see exactly what would go on display.','Được, nếu người bán đồng ý cho dùng ảnh. Giấy đồng ý trước chỉ áp dụng cho âm thanh. Thứ Sáu mình sẽ mang ảnh in tới chợ để họ xem đúng tấm sẽ trưng bày.']],[
    ['Why does Ben object to the entrance location?',['The entrance closes early.','Visitors cannot find it.','Deliveries interrupt listening.','It is too far from the market.'],2,'Ben nói tiếng xe đẩy hàng át giọng khi cửa mở.'],
    ['What advantage does the pottery room already offer?',['Equipment for listening','Free photographs','Staff to collect headphones','Space for actual stalls'],0,'Mai nhắc phòng gốm có sẵn “a listening station”.'],
    ['How does Ben want visitors to choose a story?',['By entering the seller’s name','By voting on their phones','By following a fixed sequence','By selecting a stall photograph'],3,'Ben đề nghị cho khách chọn bằng ảnh quầy hàng.'],
    ['What must Mai obtain before displaying the photographs?',['Another sound recording','Separate consent from the sellers','A larger printer','Permission to visit on Friday'],1,'Giấy cũ chỉ cho dùng âm thanh, nên Mai cần xin phép dùng ảnh.']]);
  add(1,'bikes','A fairer bicycle loan',[['Linh','Our bicycle loans are free, yet almost everyone who uses one lives on campus. Students commuting by train tell me they would like a bike too.','Dịch vụ mượn xe đạp miễn phí nhưng hầu hết người mượn sống trong trường. Sinh viên đi tàu cũng muốn mượn xe.'],['Sam','I thought the deposit put them off.','Mình tưởng họ ngại tiền đặt cọc.'],['Linh','I asked. The problem is collection. By the time the first train arrives, people from the halls have taken every bike.','Mình đã hỏi. Vấn đề là giờ nhận xe. Khi chuyến tàu đầu tiên đến thì người ở ký túc đã lấy hết xe.'],['Sam','What if half were set aside until ten? I would hate to see them standing idle all morning though.','Hay dành một nửa số xe đến mười giờ? Nhưng mình không muốn chúng nằm không suốt buổi sáng.'],['Linh','Let commuters reserve the evening before. At ten any uncollected bike goes back into the general pool. We can use the desk diary for a fortnight before paying for software.','Hãy cho người đi tàu đặt từ tối hôm trước. Đến mười giờ xe chưa nhận sẽ trở lại cho mọi người mượn. Có thể dùng sổ ở quầy trong hai tuần trước khi trả tiền mua phần mềm.'],['Sam','Agreed. Count how many reservations actually turn into rides. A full diary by itself proves very little.','Đồng ý. Hãy đếm số lượt đặt biến thành chuyến đi thực. Chỉ ghi kín sổ thì chẳng chứng minh được mấy.']],[
    ['Which explanation did Linh rule out by asking commuters?',['The deposit discouraged them.','The first train arrived too late for collection.','Campus residents reached the desk first.','There were no bikes left after the train arrived.'],0,'Sam đoán do tiền cọc, nhưng Linh đã hỏi và xác định nguyên nhân là thời điểm nhận xe.'],
    ['What happens at ten to a reserved bicycle that nobody collects?',['It stays at the station.','It is returned to its owner.','Other students can borrow it.','The desk charges a fee.'],2,'Xe chưa nhận sẽ vào lại “general pool”, tức ai cũng có thể mượn.'],
    ['Why use the desk diary during the trial?',['Commuters requested paper receipts.','It avoids buying software immediately.','Station staff have no electricity.','It guarantees that every bike is used.'],1,'Linh đề nghị thử bằng sổ hai tuần trước khi mua phần mềm.'],
    ['Which measure would convince Sam that the trial works?',['The number of pages filled','The time the first train arrives','The size of the deposit','How many bookings lead to actual rides'],3,'Sam muốn biết bao nhiêu lượt đặt trở thành chuyến đi thật.']]);
  add(2,'museum','Labels that visitors read',[['Curator','When our museum reopened, we replaced several long labels with shorter ones. Colleagues expected complaints from regular visitors. Instead, the first complaint came from a school pupil: the letters were so small that she had to lean over the rope. We enlarged the type but kept the short text. To see whether this helped, I watched visitors at two similar cases on alternate afternoons. Counting the seconds they stood there seemed sensible until I noticed one family waiting by a case simply because it was near the exit. After that, I asked departing visitors to describe one object in their own words. A boy described a cracked bowl as a thing somebody had loved enough to repair. He could not remember the date on the label, but he had understood why we displayed the bowl. That answer changed the way I write. Now I begin with one question I want a visitor to take away. Dates still appear when they help answer it. Next winter we plan to invite people who rarely visit museums to try the labels; most of the people we have spoken to so far already enjoy exhibitions.','Khi bảo tàng mở lại, chúng tôi rút gọn vài nhãn dài. Đồng nghiệp lo khách quen phàn nàn. Thế nhưng người phản ánh đầu tiên là một học sinh: chữ bé đến mức em phải nghiêng qua dây chắn. Chúng tôi tăng cỡ chữ và giữ phần lời ngắn. Tôi quan sát hai tủ tương tự vào các buổi chiều xen kẽ. Ban đầu tôi đếm thời gian khách dừng, cho đến khi thấy một gia đình chỉ đứng chờ vì tủ gần lối ra. Sau đó tôi nhờ khách ra về tự mô tả một hiện vật. Một em nói chiếc bát nứt được ai đó yêu quý đến mức chịu sửa lại. Em quên niên đại nhưng hiểu lý do trưng bày bát. Câu trả lời ấy thay đổi cách tôi viết: giờ tôi bắt đầu bằng một câu hỏi muốn khách nhớ khi ra về. Tôi vẫn ghi niên đại khi nó giúp trả lời câu hỏi. Mùa đông tới chúng tôi sẽ mời những người ít đi bảo tàng thử nhãn mới vì đa số người được hỏi vốn đã thích triển lãm.']],[
    ['What prompted the first change after the museum reopened?',['Regulars missed the longer texts.','A pupil could barely read the small print.','A rope had fallen across a case.','Dates were missing from every label.'],1,'Học sinh phải nghiêng qua dây vì chữ quá nhỏ nên bảo tàng tăng cỡ chữ.'],
    ['What did the family near the exit reveal about the curator’s method?',['Families prefer cases near doors.','Afternoon visitors read faster.','Time spent beside a case can be misleading.','Visitors avoid speaking to staff.'],2,'Gia đình đứng chờ cạnh lối ra chứ không đọc nhãn dù thời gian dừng dài.'],
    ['What impressed the curator about the boy’s description?', ['He understood the significance of the repair.','He identified the exact date.','He knew the owner’s name.','He recognised the artist’s signature.'],0,'Em hiểu việc sửa chiếc bát cho thấy nó được trân quý.'],
    ['When does the curator now include dates?', ['Only on labels aimed at pupils','Whenever a visitor requests them','Only for objects that have been repaired','When they help explain the main question'],3,'Người nói vẫn ghi niên đại khi nó giúp trả lời câu hỏi trung tâm.'],
    ['Why invite infrequent museum visitors next winter?', ['To find people willing to work at the exit','To hear views missing from the feedback so far','To replace the school group entirely','To select new objects for the cases'],1,'Phần lớn ý kiến hiện nay đến từ người vốn thích triển lãm; nhóm ít đi sẽ bổ sung góc nhìn.']]);
}

{
  const exam = window.VSTEP_EXAMS_B2[0];
  function passage(slug,title,topicVi,paragraphs,items) {
    const offset = exam.reading.reduce((count,p)=>count+p.questions.length,0);
    const anchor = i => 'b201-' + slug + '-p' + i;
    exam.reading.push({
      title, topicVi,
      wordCount: paragraphs.join(' ').split(/\s+/).length,
      passageHtml: paragraphs.map((p,i)=>'<p><span class="para-tag">['+(i+1)+']</span> <mark class="ev-mark" data-ev="'+anchor(i+1)+'">'+p+'</mark></p>').join('\n'),
      questions:items.map(([p,type,stem,options,answer,explainVi],i)=>({
        id:'b201-'+slug+'-q'+i,qNum:offset+i+1,type,stem,options,answer,explainVi,evidenceId:anchor(p)
      }))
    });
  }
  passage('atlas','An atlas you can hear','Bản đồ âm thanh và ký ức địa phương',[
    'Visitors to the town of Harton used to collect a paper map from the railway station. It showed buildings of historical interest, but somebody who followed it on a Sunday morning would have found several locked doors. When a group of students offered to make a new map, the station manager expected them to add opening hours. Instead, they asked a stranger question. What could a visitor discover about a place without going inside it at all? Their answer was a series of short recordings which people could hear while walking through the town. Each recording was linked to a point on a map that fitted on a phone screen.',
    'The students began by standing near the places marked on the old map. Outside the former factory they recorded traffic and a dog that would not stop barking. The result could have come from almost any street. A woman waiting for her bus suggested they come back just before six on Tuesday. At that hour a baker in the next street wheeled trays across the same stones on which her father had once pushed his bicycle to work. The students kept the sound of the trays and invited the woman to explain why it mattered to her. A recording did not have to be old, they realised, to carry a memory.',
    'Their first version played the memories automatically as walkers approached each point. On a trial walk this feature worked perfectly until two friends stopped outside a closed shop to talk. Their conversation was interrupted three times as the phone lost and then recovered its position. One friend put the phone away. The other suggested a play button beside each point. The students worried that visitors might miss something if they had to decide when to listen. But nobody on the second trial complained about missing a story. Several walkers liked being able to finish their conversation before starting the next one.',
    'One recording proved more difficult to share. It featured two brothers remembering the night a local dance hall closed. They agreed on the final song but disagreed about the year. An early draft of the introduction gave a single date, taken from a newspaper report. When the brothers heard it, one felt that his memory was being marked like a school exercise. The students changed the introduction. It now says when the newspaper reported the closure and lets listeners hear both accounts. They also sent the brothers the final recording before putting it online. The brothers could still remove a detail that they felt should stay in the family.',
    'The station manager wanted to know whether the recordings brought more visitors into town. The students could count how often a file began to play, but a visitor could play it twice, and a resident could listen from home. Instead of promising a figure for new visitors, they left postcards at the station asking people to describe something they had noticed on their walk. One card mentioned the polished stones in front of the bakery. Another described listening from a kitchen hundreds of miles away and remembering the same street. That second card did little to answer the manager’s question. It did, however, suggest a use for the map which the students had never planned: helping former residents revisit a place they could no longer easily reach.'
  ],[
    [1,'Detail','What improvement had the station manager originally expected?',['A larger phone screen','A list of opening times','A new walking route','Photographs of locked doors'],1,'Quản lý tưởng nhóm sẽ thêm giờ mở cửa vào bản đồ.'],
    [1,'Purpose','What question guided the students’ alternative project?',['How could historic buildings earn more?','Which streets had no phone coverage?','What could people learn while remaining outside?','Which doors needed to be unlocked?'],2,'Nhóm hỏi khách có thể khám phá điều gì mà không cần vào trong.'],
    [2,'Inference','Why were the traffic and barking disappointing as a recording?', ['They did little to distinguish Harton from other places.','The microphone failed to pick them up.','The former factory was still operating.','Passengers objected to the noise.'],0,'Âm thanh này có thể xuất hiện trên hầu hết mọi con phố.'],
    [2,'Detail','How did the baker’s trays relate to the woman’s story?', ['Her father had made the trays.','She used them to carry a bicycle.','They had belonged to the factory.','They crossed stones her father used to travel over.'],3,'Xe đẩy đi qua chính mặt đá nơi cha bà từng dắt xe đi làm.'],
    [3,'Cause','Why did one conversation trigger repeated interruptions?', ['The friends kept choosing new tracks.','The phone repeatedly lost its location.','The shopkeeper played music.','The same interview appeared on three maps.'],1,'Điện thoại mất rồi lại xác định được vị trí nên phát lại.'],
    [3,'Attitude','What concern did the students have about manual playback?', ['Walkers might overlook some recordings.','Visitors would lose their maps.','The friends would have to separate.','The interviews would need shortening.'],0,'Nhóm lo người nghe phải tự bấm nên có thể bỏ lỡ nội dung.'],
    [4,'Reference','In “When the brothers heard it”, what did they hear?', ['The final song','Their father’s bicycle','An introduction giving one date','A telephone conversation'],2,'“It” chỉ lời dẫn phiên bản đầu, trong đó chốt một năm.'],
    [4,'Inference','What principle does the revised dance-hall introduction illustrate?', ['All personal accounts have to agree.','A newspaper should be kept anonymous.','Memories must replace written records.','Different sources can be presented side by side.'],3,'Lời dẫn mới nêu thông tin báo chí rồi cho nghe cả hai ký ức.'],
    [5,'Detail','Why could play counts give a misleading picture of tourism?', ['The station had stopped distributing maps.','Listeners could replay a file or listen from home.','Visitors avoided the bakery.','Postcards recorded only negative feedback.'],1,'Lượt phát bao gồm phát lại hoặc nghe ở nhà nên không bằng số khách mới.'],
    [5,'Inference','What new audience did the distant kitchen listener suggest?', ['Former residents unable to travel back easily','Bakers looking for equipment','Researchers comparing phone models','Students seeking train timetables'],0,'Tấm thiệp gợi ý bản đồ giúp người từng sống ở đây trở về qua âm thanh.']
  ]);
  passage('lunch','What the empty trays could not tell us','Đo lường và cải tiến bữa trưa học đường',[
    'On a Monday in October the cooks at Bell Lane College put two dishes on the lunch counter: a familiar vegetable pie and a new bean stew. By half past twelve the stew tray was empty. From the kitchen door this looked like an easy victory for a cheaper dish which the cooks had spent weeks developing. The next day they made twice as much and had to throw nearly half of it away. Before taking the stew off the menu altogether, the catering supervisor, Rosa, asked two students to help her find out what an empty tray actually meant. They agreed to watch the counter on three different days. Neither student worked in the kitchen, so both could observe the queue from the same side as their classmates.',
    'The first student noticed that the tray nearest the entrance always emptied first, whatever it contained. People carrying heavy bags rarely walked to the far end before deciding what to eat. The second student timed the queue. When a class ended late, the last students had less than fifteen minutes for lunch. Many took whatever was ready to serve, even if they would normally have preferred something else. These observations did not prove that nobody liked the stew. They simply made it harder to claim that an empty tray was evidence of a strong preference. Other details of the service could produce the same result.',
    'Rosa proposed moving the dishes halfway through each lunch. This sounded fair until a cook pointed out that the front of the counter was beside a cold door. A thick pie could stand there longer than a shallow tray of stew without losing much heat. Switching them might solve a problem with position while creating a new one with temperature. Instead, they put a large card outside the entrance showing both dishes, their ingredients and the waiting time for each. A student could then decide before picking up a tray. The cooks continued to record what they served, but they also weighed what came back on plates.',
    'Weighing leftovers brought its own surprises. One student returned almost a full serving and told Rosa that the stew tasted fine. She had asked for half a portion because she had eaten breakfast late, but the server had already filled the bowl. Another student finished his entire bowl and said he would never choose the stew again: he simply disliked wasting food. Their stories showed how risky it was to translate the weight of food into a judgement about taste. Yet the weight still mattered to the cooks, who had to order ingredients and pay to dispose of waste. They decided to keep the scales and add a short, optional conversation.',
    'By the end of the month the most popular change was surprisingly ordinary. A small bowl became a standard choice, available without having to explain why one wanted less food. Students could return for more if any stew remained. The cooks bought fewer beans per lunch, even though the number of people trying the stew went up. Rosa refused a suggestion to advertise the experiment as proof that students preferred beans to pie. Her notes showed something narrower and more practical. When students knew what was available and could choose a suitable amount, the kitchen could feed more people with less waste. Another college hoping to copy the idea would have to look at its own queue, portions and timetable before expecting the same result.'
  ],[
    [1,'Sequence','What happened after the cooks doubled the quantity of stew?', ['Both dishes sold out earlier.','The pie disappeared from the menu.','Much of the stew was discarded.','The lunch counter opened later.'],2,'Ngày thứ hai gần nửa số món hầm bị bỏ đi.'],
    [2,'Detail','What did students with heavy bags tend to do?', ['Pick food close to the entrance','Leave their bags in the kitchen','Wait for a later lunch','Ask for a second serving'],0,'Họ ít đi tới cuối quầy trước khi chọn món.'],
    [2,'Inference','What was the effect of a late class on lunch decisions?', ['Students ordered more expensive food.','The cooks removed hot dishes.','The queue moved to another door.','Speed of service mattered more.'],3,'Còn chưa tới 15 phút, nhiều người lấy món có thể phục vụ ngay.'],
    [2,'Reference','What does “the same result” refer to?', ['A late end to a class','A tray becoming empty','A drop in ingredient costs','A heavy bag falling over'],1,'Vị trí và tốc độ phục vụ cũng có thể làm khay hết món.'],
    [3,'Cause','Why did a cook question the proposed exchange of positions?', ['The printed card would need updating.','The pie needed a smaller tray.','Cold air affected the dishes differently.','Students could not see the back counter.'],2,'Ở gần cửa lạnh, bánh dày giữ nhiệt tốt hơn món hầm trong khay nông.'],
    [3,'Purpose','What decision did the card allow students to make earlier?', ['Which dish to select','How much food to order for tomorrow','Whether to move the door','Who would clear the tables'],0,'Thẻ ngoài lối vào ghi món, thành phần và thời gian chờ để chọn trước.'],
    [4,'Contrast','What do the two students’ experiences jointly demonstrate?', ['Everyone prefers a small bowl.','Late breakfasts reduce waste.','Empty bowls indicate a successful recipe.','Leftovers alone reveal little about enjoyment.'],3,'Một người để thừa dù thấy ngon, người kia ăn hết dù không muốn chọn lại.'],
    [4,'Detail','Why did the cooks continue weighing returned food?', ['To find out who ate breakfast','To manage purchasing and waste costs','To give students marks','To compare the weight of two bowls'],1,'Khối lượng vẫn liên quan đến đặt nguyên liệu và chi phí xử lý phần bỏ đi.'],
    [5,'Inference','What was convenient about the new small-bowl option?', ['It came with free pie.','It guaranteed an extra bowl later.','It could be chosen without a personal explanation.','It was reserved for late arrivals.'],2,'Khẩu phần nhỏ thành lựa chọn thông thường nên không cần giải thích.'],
    [5,'Main idea','Which conclusion is closest to Rosa’s?', ['Better information and portions helped this kitchen reduce waste.','Beans were generally more popular than pie.','All colleges should use the same lunch timetable.','Weighing food was enough to explain student choices.'],0,'Rosa giới hạn kết luận ở cách cung cấp thông tin và khẩu phần phù hợp tại trường mình.']
  ]);
}

{
  const exam = window.VSTEP_EXAMS_B2.find(e => e.id === "b2-02");
  const recordings = [
  {
    "part": 0,
    "id": "b2-02-extra0",
    "title": "Pool lockers",
    "lines": [
      {
        "speaker": "Receptionist",
        "en": "The pool is open during the changing-room repairs. Leave valuables with reception before you go downstairs. The spare lockers by the showers have doors, but their locks haven't been fitted yet.",
        "vi": "Hồ bơi vẫn mở. Hãy gửi đồ quý ở quầy trước khi xuống tầng vì tủ cạnh vòi sen chưa lắp khóa."
      }
    ],
    "questions": [
      {
        "stem": "Where should swimmers leave valuables today?",
        "options": [
          "At reception",
          "Beside the showers",
          "In a spare locker",
          "Downstairs by the pool"
        ],
        "answer": 0,
        "explainVi": "Tủ mới có cửa nhưng chưa có khóa nên cần gửi ở quầy.",
        "qNum": 13
      }
    ]
  },
  {
    "part": 0,
    "id": "b2-02-extra1",
    "title": "Walking group",
    "lines": [
      {
        "speaker": "Guide",
        "en": "Tomorrow's walk ends at the station as usual. Meet by the fountain instead of the station entrance; the market stalls will block our usual starting point until midday.",
        "vi": "Ngày mai chuyến đi vẫn kết thúc ở ga nhưng tập trung ở đài phun nước vì quầy chợ chắn điểm xuất phát cũ tới trưa."
      }
    ],
    "questions": [
      {
        "stem": "What has changed about tomorrow's walk?",
        "options": [
          "Its finish time",
          "Its final stop",
          "Its length",
          "Its meeting place"
        ],
        "answer": 3,
        "explainVi": "Điểm cuối giữ nguyên; nhóm đổi nơi tập trung sang đài phun nước.",
        "qNum": 14
      }
    ]
  },
  {
    "part": 0,
    "id": "b2-02-extra2",
    "title": "Kitchen scales",
    "lines": [
      {
        "speaker": "Tutor",
        "en": "For the evening cookery class bring an empty jar with a lid. We have scales for weighing ingredients and enough aprons for everyone, but nothing to carry the soup home in.",
        "vi": "Lớp nấu ăn tối cần mang lọ rỗng có nắp. Lớp đủ cân và tạp dề nhưng thiếu vật đựng súp mang về."
      }
    ],
    "questions": [
      {
        "stem": "Which item must participants supply?",
        "options": [
          "A lidded container",
          "A kitchen scale",
          "An apron",
          "Soup ingredients"
        ],
        "answer": 0,
        "explainVi": "Cần lọ có nắp để mang súp về.",
        "qNum": 15
      }
    ]
  },
  {
    "part": 0,
    "id": "b2-02-extra3",
    "title": "Borrowed poles",
    "lines": [
      {
        "speaker": "Volunteer",
        "en": "If you borrowed walking poles on Sunday, keep them until our next session. The centre is taking inventory this week and the returns cupboard is locked. Your loan date has been extended automatically.",
        "vi": "Ai mượn gậy đi bộ hôm Chủ nhật hãy giữ đến buổi sau. Trung tâm kiểm kê nên tủ trả đồ đang khóa, hạn mượn đã tự gia hạn."
      }
    ],
    "questions": [
      {
        "stem": "What should borrowers do about Sunday's poles?",
        "options": [
          "Email for an extension",
          "Return them to reception",
          "Pay for another week",
          "Bring them to the next session"
        ],
        "answer": 3,
        "explainVi": "Thông báo yêu cầu giữ đến buổi kế và đã tự gia hạn.",
        "qNum": 16
      }
    ]
  },
  {
    "part": 0,
    "id": "b2-02-extra4",
    "title": "The garden gate",
    "lines": [
      {
        "speaker": "Gardener",
        "en": "The herb garden will open at ten on Saturday. Anyone bringing a box of seedlings may use the side gate at nine to unload. Early access is for deliveries only; the plant exchange still begins at ten.",
        "vi": "Vườn mở mười giờ thứ Bảy. Người chở hộp cây giống được vào cổng bên lúc chín giờ để dỡ hàng; đổi cây vẫn bắt đầu lúc mười giờ."
      }
    ],
    "questions": [
      {
        "stem": "Who may use the garden gate before opening?",
        "options": [
          "People unloading seedlings",
          "People wanting first choice of plants",
          "All exchange members",
          "Visitors buying tickets"
        ],
        "answer": 0,
        "explainVi": "Quyền vào sớm chỉ dành cho người giao cây giống.",
        "qNum": 17
      }
    ]
  },
  {
    "part": 1,
    "id": "b2-02-extra5",
    "title": "Choosing a water stop",
    "lines": [
      {
        "speaker": "Nora",
        "en": "Shall we put our water table at the top of the hill? Everybody stops for a breath there anyway.",
        "vi": "Hay đặt bàn nước trên đỉnh dốc? Ai cũng dừng thở ở đó."
      },
      {
        "speaker": "Huy",
        "en": "I tried carrying a full container up there yesterday. Half the water splashed out. The gate near the playground has a tap and it's still on the walking route.",
        "vi": "Hôm qua mình mang can đầy lên đó và bị sóng ra nửa can. Cổng gần sân chơi có vòi và vẫn nằm trên đường đi."
      },
      {
        "speaker": "Nora",
        "en": "But isn't the playground locked before ten?",
        "vi": "Nhưng trước mười giờ sân chơi đóng cửa mà?"
      },
      {
        "speaker": "Huy",
        "en": "The gate is. The tap faces the street. We should take a folding table, though. The stone wall beside the tap is too narrow for cups.",
        "vi": "Cổng khóa nhưng vòi quay ra phố. Cần mang bàn gấp vì tường cạnh vòi quá hẹp để đặt cốc."
      },
      {
        "speaker": "Nora",
        "en": "I'll bring mine. Last year people kept throwing away half-full cups. Could we put out smaller ones, with a sign saying they can refill?",
        "vi": "Mình mang bàn. Năm ngoái nhiều người vứt cốc còn nửa nước. Hay dùng cốc nhỏ kèm bảng nhắc được lấy thêm?"
      }
    ],
    "questions": [
      {
        "stem": "Why does Nora initially favour the hilltop?",
        "options": [
          "There is a tap there.",
          "It is nearer her house.",
          "Walkers already pause there.",
          "A folding table is stored there."
        ],
        "answer": 2,
        "explainVi": "Nora nói mọi người vốn đã dừng ở đó để nghỉ.",
        "qNum": 18
      },
      {
        "stem": "What difficulty did Huy experience on the hill?",
        "options": [
          "He missed the gate.",
          "The cups blew away.",
          "Water spilled during transport.",
          "The tap was turned off."
        ],
        "answer": 2,
        "explainVi": "Nửa can nước bị sóng ra khi mang lên dốc.",
        "qNum": 19
      },
      {
        "stem": "Why can the tap be used before ten?",
        "options": [
          "It is accessible from the street.",
          "Huy has a key.",
          "Visitors can climb the wall.",
          "The playground opens early for walkers."
        ],
        "answer": 0,
        "explainVi": "Vòi hướng ra phố dù cổng sân chơi khóa.",
        "qNum": 20
      },
      {
        "stem": "What is the purpose of Nora's smaller cups?",
        "options": [
          "Reduce the walking distance",
          "Avoid using a table",
          "Limit each person to one drink",
          "Reduce waste while allowing refills"
        ],
        "answer": 3,
        "explainVi": "Cốc nhỏ giảm nước thừa và người đi vẫn được lấy thêm.",
        "qNum": 21
      }
    ]
  },
  {
    "part": 1,
    "id": "b2-02-extra6",
    "title": "Cooking on the radio",
    "lines": [
      {
        "speaker": "An",
        "en": "You asked me to explain my lentil dish on the radio. Should I bring the finished dish to the studio?",
        "vi": "Bạn mời mình lên đài giới thiệu món đậu lăng. Có cần mang món đã nấu tới không?"
      },
      {
        "speaker": "Jo",
        "en": "A photo would be useful for the website, but on air we need details listeners can hear. What tells you the onions are ready?",
        "vi": "Trang web dùng được ảnh nhưng trên sóng cần dấu hiệu người nghe hiểu được. Làm sao biết hành đã đạt?"
      },
      {
        "speaker": "An",
        "en": "My grandmother said to wait until the sharp smell softens. She never used a timer because our old stove heated unevenly.",
        "vi": "Bà mình bảo đợi đến khi hành hết mùi hăng. Bếp cũ nóng không đều nên bà chẳng dùng đồng hồ."
      },
      {
        "speaker": "Jo",
        "en": "That's exactly the sort of detail we need. One listener wrote that recipes often assume everyone owns a blender. Does yours need one?",
        "vi": "Đúng kiểu chi tiết mình cần. Thính giả nói công thức hay mặc định ai cũng có máy xay. Món bạn có cần không?"
      },
      {
        "speaker": "An",
        "en": "Only if you want it completely smooth. A fork works for a rougher texture. I'll demonstrate that version, and mention the blender at the end.",
        "vi": "Chỉ cần nếu muốn thật mịn. Dĩa nghiền được kiểu thô hơn. Mình sẽ trình bày cách dùng dĩa và nhắc máy xay ở cuối."
      }
    ],
    "questions": [
      {
        "stem": "Where would a photograph be useful according to Jo?",
        "options": [
          "On the studio wall",
          "In the listener's letter",
          "On the programme website",
          "On the recipe timer"
        ],
        "answer": 2,
        "explainVi": "Jo nói ảnh phù hợp cho website.",
        "qNum": 22
      },
      {
        "stem": "Why did An's grandmother avoid timing the onions?",
        "options": [
          "Her stove did not heat consistently.",
          "She preferred uncooked onions.",
          "She lost her timer.",
          "The radio signal was poor."
        ],
        "answer": 0,
        "explainVi": "Bếp cũ tỏa nhiệt không đều nên bà dựa vào mùi.",
        "qNum": 23
      },
      {
        "stem": "What point did the listener make about recipes?",
        "options": [
          "They use too many onions.",
          "They take too little time.",
          "They need clearer photographs.",
          "They assume access to particular equipment."
        ],
        "answer": 3,
        "explainVi": "Thính giả phàn nàn về việc mặc định ai cũng có máy xay.",
        "qNum": 24
      },
      {
        "stem": "Which version will An demonstrate?",
        "options": [
          "A chilled version",
          "A mixture made in advance",
          "One with no lentils",
          "One mashed with a fork"
        ],
        "answer": 3,
        "explainVi": "An chọn phiên bản nghiền dĩa, máy xay chỉ được nhắc cuối bài.",
        "qNum": 25
      }
    ]
  },
  {
    "part": 2,
    "id": "b2-02-extra7",
    "title": "The borrowed allotment",
    "lines": [
      {
        "speaker": "Speaker",
        "en": "I used to advertise our community garden as a place to grow your own dinner. Then a visitor asked when exactly she would receive her dinner. She thought her membership bought a weekly box of vegetables. We changed the notice to say that members share the work as well as the harvest. That solved one misunderstanding but exposed another. People with free Saturdays could come to the big digging sessions, while people working weekends felt they had nothing to offer. We began keeping a list of small jobs on the gate. Someone passing on Wednesday could tie up a leaning plant or record the water level in the tank. Nobody needed to wait for a supervisor. To my surprise the most popular job was recording the water level. It took a minute and made the next person's decision about watering easier. At harvest time we asked members what they valued. I expected them to mention the tomatoes. One woman showed me a page of names in her pocket diary: neighbours she could now ask for help when she went away. Next season I will still count the vegetables, because we have to plan what to plant, but I will leave room for answers I hadn't thought to count.",
        "vi": "Tôi từng quảng cáo vườn là nơi tự trồng bữa tối. Một khách lại tưởng phí hội viên mua được hộp rau mỗi tuần. Chúng tôi sửa thông báo, nói rõ cùng lao động và chia thu hoạch. Người rảnh thứ Bảy đi đào đất được còn người làm cuối tuần thấy mình chẳng giúp được gì. Chúng tôi treo danh sách việc nhỏ trên cổng: ai qua thứ Tư có thể buộc cây nghiêng hay ghi mực nước bể, không cần chờ giám sát. Ghi mực nước được thích nhất vì chỉ tốn một phút và giúp người kế quyết định tưới. Khi thu hoạch tôi tưởng mọi người sẽ nhắc cà chua. Một phụ nữ cho xem danh sách hàng xóm có thể nhờ giúp lúc đi xa. Mùa tới tôi vẫn đếm rau để lên kế hoạch trồng nhưng cũng ghi những giá trị bất ngờ."
      }
    ],
    "questions": [
      {
        "stem": "What did the first visitor expect her membership to provide?",
        "options": [
          "Regular deliveries of vegetables",
          "A private garden gate",
          "A Saturday gardening course",
          "A water tank"
        ],
        "answer": 0,
        "explainVi": "Bà tưởng phí hội viên mua một hộp rau hằng tuần.",
        "qNum": 26
      },
      {
        "stem": "Who felt left out of the digging sessions?",
        "options": [
          "Neighbours going on holiday",
          "People without diaries",
          "Members working weekends",
          "Visitors growing tomatoes"
        ],
        "answer": 2,
        "explainVi": "Lịch đào đất thứ Bảy loại người phải đi làm cuối tuần.",
        "qNum": 27
      },
      {
        "stem": "How did the list on the gate change participation?",
        "options": [
          "It let members help at convenient times.",
          "It guaranteed personal supervision.",
          "It assigned everyone a fixed weekday.",
          "It replaced all group sessions."
        ],
        "answer": 0,
        "explainVi": "Người qua vườn ngày khác có thể tự làm việc nhỏ.",
        "qNum": 28
      },
      {
        "stem": "Why was recording the tank level helpful?",
        "options": [
          "It measured tomato quality.",
          "It earned an extra harvest share.",
          "It identified the supervisor.",
          "It informed the next watering decision."
        ],
        "answer": 3,
        "explainVi": "Mực nước giúp người tới sau quyết định việc tưới.",
        "qNum": 29
      },
      {
        "stem": "What did the pocket diary illustrate?",
        "options": [
          "A need for stricter attendance",
          "The exact value of produce",
          "Relationships formed through the garden",
          "The best date for planting"
        ],
        "answer": 2,
        "explainVi": "Danh sách là hàng xóm bà có thể nhờ giúp khi đi xa.",
        "qNum": 30
      }
    ]
  },
  {
    "part": 2,
    "id": "b2-02-extra8",
    "title": "Learning to lead a walk",
    "lines": [
      {
        "speaker": "Trainer",
        "en": "When I trained as a volunteer walk leader, I spent an evening memorising the names of trees. On my first outing nobody asked about a tree. Instead, a man at the back wanted to know whether the path had another bench before the bridge. I didn't know. I had checked the distance and ignored the places where someone might need a break. The next week I walked the route again with a notebook. I marked seats, toilets and places where a person could leave early without getting lost. I used to think telling people about an early exit would encourage them to give up. In practice it helped one nervous newcomer join us: knowing she could leave made starting easier. At a busy junction I now stop on the near side and wait for everyone, instead of leading half the group across and waving the others after me. Finally, I always ask another volunteer to walk last. That person's job is to notice changes of pace, not to pressure slow walkers. The best report I received was that two strangers at the back had been talking so happily they hadn't noticed the hill.",
        "vi": "Khi học dẫn nhóm đi bộ, tôi dành cả tối học tên cây. Buổi đầu chẳng ai hỏi về cây; một người cuối đoàn hỏi trước cầu còn ghế nào không. Tôi chỉ kiểm tra khoảng cách mà quên chỗ nghỉ. Tuần sau tôi ghi ghế, nhà vệ sinh và điểm có thể rời nhóm sớm mà không lạc. Từng lo nói về lối ra sẽ khiến người ta bỏ cuộc, tôi thấy một người mới yên tâm tham gia vì biết có thể rời sớm. Ở giao lộ đông, tôi đợi cả đoàn bên này đường thay vì dẫn nửa nhóm qua rồi vẫy nhóm sau. Tôi nhờ một tình nguyện viên đi cuối để nhận biết thay đổi tốc độ, không thúc ép ai. Báo cáo thú vị nhất là hai người lạ cuối đoàn nói chuyện vui đến mức quên cả dốc."
      }
    ],
    "questions": [
      {
        "stem": "Which information had the trainer overlooked on the first outing?",
        "options": [
          "The distance to the bridge",
          "The names of trees",
          "The date of the walk",
          "Opportunities to rest"
        ],
        "answer": 3,
        "explainVi": "Người dẫn biết khoảng cách nhưng không biết có ghế trước cầu không.",
        "qNum": 31
      },
      {
        "stem": "Why did the newcomer join after hearing about an early exit?",
        "options": [
          "She planned to guide the group.",
          "She wanted a shorter hill.",
          "She knew the route already.",
          "She could leave if necessary."
        ],
        "answer": 3,
        "explainVi": "Biết có thể rời sớm khiến người mới bớt lo khi bắt đầu.",
        "qNum": 32
      },
      {
        "stem": "What does the trainer do before crossing a busy junction?",
        "options": [
          "Waits for the entire group on the starting side",
          "Sends slow walkers first",
          "Waves from across the road",
          "Asks strangers to lead"
        ],
        "answer": 0,
        "explainVi": "Người dẫn dừng bên này và đợi mọi người.",
        "qNum": 33
      },
      {
        "stem": "What is the final volunteer meant to monitor?",
        "options": [
          "Which tree attracts attention",
          "How many seats are empty",
          "Changes in walking speed",
          "How long everyone speaks"
        ],
        "answer": 2,
        "explainVi": "Đi cuối để phát hiện thay đổi nhịp đi của đoàn.",
        "qNum": 34
      },
      {
        "stem": "Why end the talk with the story of the two strangers?",
        "options": [
          "To warn against missing junctions",
          "To encourage faster walking",
          "To show the hill was unusually low",
          "To illustrate an enjoyable experience at the back"
        ],
        "answer": 3,
        "explainVi": "Họ mải trò chuyện vui đến quên dốc, minh họa giá trị của việc đi theo nhịp thoải mái.",
        "qNum": 35
      }
    ]
  }
];
  for (const {part, ...recording} of recordings) exam.listening[part].recordings.push(recording);
  exam.listening.forEach((p,i)=>{ p.partLabel = ["Part 1 • Thông báo ngắn","Part 2 • Hội thoại","Part 3 • Bài nói"][i]; });
  exam.reading = [exam.reading, ...[
  {
    "title": "The long way to the corner shop",
    "topicVi": "Đường đi bộ tiếp cận được",
    "wordCount": 542,
    "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"b2-02-r0p1\">When Ellen moved into a flat above a bakery, the owner told her that the corner shop was five minutes away. He was right for a person who could take the steps beside the railway bridge. Ellen was pushing her father in a wheelchair. By the time they reached the shop, the bread they had brought from downstairs was cold. A map on the council website showed that both streets had pavements. What it failed to show was that a pavement could exist on paper and still lead a traveller to a dead end. Ellen sent the council a photograph of the steps and a description of the longer journey.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"b2-02-r0p2\">The reply came from a transport planner called Jo. She had a budget to improve just one crossing, and a drawer full of requests for changes across town. She asked Ellen whether local people might help her compare the routes. Rather than inviting them to a meeting in the town hall, Ellen suggested that they meet outside their own front doors. The first volunteer was a retired postman. He could name almost every street in the area, yet he had never noticed the missing section of pavement beside the bridge. On his rounds he had always crossed the road before reaching it.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"b2-02-r0p3\">Over the following fortnight, volunteers walked beside people making ordinary trips. Their instructions were to let the traveller choose the route. At first a volunteer wanted to steer a mother towards a smooth new crossing, until she explained that it added a busy road to her son's walk to school. A flat surface mattered less to her than staying on the same side of the traffic. The volunteers began marking decisions on their maps as well as physical features. A line turning away from a crossing might now carry a note explaining who had avoided it and why.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"b2-02-r0p4\">One suggestion attracted more signatures than any other. Residents wanted a crossing outside the railway station, where commuters often hurried into traffic. Jo agreed that the site deserved attention. But the busiest hour there was also the hour when most volunteers had been collecting signatures. At a quieter junction near a clinic, several people said they had stopped walking there altogether. Counting people who still crossed the road would leave those residents out of the picture. Jo therefore visited the clinic during an afternoon appointment session and asked how patients had arrived and whether they would have preferred another route.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"b2-02-r0p5\">In the end the council chose the clinic junction. It published both the decision and the evidence for it, including the station petition. Some commuters were disappointed, but several offered to help plan a later project after they saw how their request had been considered. Ellen still takes the long way to the corner shop. She regards the map as a promise to keep asking better questions, rather than a list of problems the town has already solved. Its most useful feature, she says, is a blank space beside each route where somebody can write about a journey they wanted to make but never began. Jo now keeps a copy at the clinic reception as well as at the station, so that people who rarely walk outside can add their experience too.</mark></p>",
    "questions": [
      {
        "stem": "Whose journey did the bakery owner's estimate fit?",
        "options": [
          "A walker able to use the steps",
          "A parent using a buggy",
          "A cyclist avoiding the bridge",
          "A wheelchair user taking a detour"
        ],
        "answer": 0,
        "explainVi": "Năm phút chỉ đúng với người đi được bậc thang cạnh cầu.",
        "id": "b2-02-q11",
        "qNum": 11,
        "type": "Detail",
        "evidenceId": "b2-02-r0p1"
      },
      {
        "stem": "What did Ellen's photograph help explain?",
        "options": [
          "Why the shop had closed",
          "Where the railway line ended",
          "Why a mapped pavement did not ensure access",
          "How a bakery received deliveries"
        ],
        "answer": 2,
        "explainVi": "Bậc thang chặn xe lăn dù bản đồ thể hiện có vỉa hè.",
        "id": "b2-02-q12",
        "qNum": 12,
        "type": "Inference",
        "evidenceId": "b2-02-r0p1"
      },
      {
        "stem": "Why did Jo need to compare routes?",
        "options": [
          "Funding covered only one crossing.",
          "The clinic was moving.",
          "All petitions had expired.",
          "The council needed a new railway map."
        ],
        "answer": 0,
        "explainVi": "Jo chỉ có kinh phí cải tạo một điểm qua đường.",
        "id": "b2-02-q13",
        "qNum": 13,
        "type": "Purpose",
        "evidenceId": "b2-02-r0p2"
      },
      {
        "stem": "Why had the postman missed the gap?",
        "options": [
          "He delivered only by bicycle.",
          "He worked after dark.",
          "He avoided the whole district.",
          "He usually crossed earlier."
        ],
        "answer": 3,
        "explainVi": "Ông thường sang đường trước khi tới đoạn thiếu vỉa hè.",
        "id": "b2-02-q14",
        "qNum": 14,
        "type": "Detail",
        "evidenceId": "b2-02-r0p2"
      },
      {
        "stem": "Why did the mother avoid the new crossing?",
        "options": [
          "Its surface was uneven.",
          "The school gate there was locked.",
          "It introduced another busy road to negotiate.",
          "Her son preferred the station."
        ],
        "answer": 2,
        "explainVi": "Điểm qua đường phẳng nhưng khiến hai mẹ con phải qua thêm đường đông.",
        "id": "b2-02-q15",
        "qNum": 15,
        "type": "Inference",
        "evidenceId": "b2-02-r0p3"
      },
      {
        "stem": "What does “steer” mean in the volunteer's proposal?",
        "options": [
          "Record",
          "Block",
          "Guide",
          "Warn against"
        ],
        "answer": 2,
        "explainVi": "Tình nguyện viên muốn hướng người mẹ tới điểm qua đường mới.",
        "id": "b2-02-q16",
        "qNum": 16,
        "type": "Vocabulary",
        "evidenceId": "b2-02-r0p3"
      },
      {
        "stem": "What weakened a simple comparison based on signatures?",
        "options": [
          "Collection times favoured station users.",
          "Patients signed twice.",
          "Station users all lived elsewhere.",
          "Volunteers lost the clinic petition."
        ],
        "answer": 0,
        "explainVi": "Giờ thu chữ ký trùng lúc nhà ga đông nhất.",
        "id": "b2-02-q17",
        "qNum": 17,
        "type": "Evidence",
        "evidenceId": "b2-02-r0p4"
      },
      {
        "stem": "Who would disappear from a count of current walkers?",
        "options": [
          "Children accompanied by parents",
          "People carrying bags",
          "Volunteers at the station",
          "Residents who had given up that journey"
        ],
        "answer": 3,
        "explainVi": "Người đã bỏ đi bộ không xuất hiện trong lượt qua đường hiện tại.",
        "id": "b2-02-q18",
        "qNum": 18,
        "type": "Inference",
        "evidenceId": "b2-02-r0p4"
      },
      {
        "stem": "What encouraged some commuters to help again?",
        "options": [
          "A guarantee of immediate funding",
          "A shorter route to the station",
          "An invitation to work for the clinic",
          "Seeing the reasons behind the decision"
        ],
        "answer": 3,
        "explainVi": "Công khai bằng chứng giúp họ thấy kiến nghị đã được xem xét.",
        "id": "b2-02-q19",
        "qNum": 19,
        "type": "Attitude",
        "evidenceId": "b2-02-r0p5"
      },
      {
        "stem": "What does the blank space on the map invite people to record?",
        "options": [
          "The price of future crossings",
          "The time trains arrive",
          "Trips prevented by barriers",
          "Projects already completed"
        ],
        "answer": 2,
        "explainVi": "Ellen muốn ghi cả hành trình mong muốn nhưng chưa thể bắt đầu.",
        "id": "b2-02-q20",
        "qNum": 20,
        "type": "Main idea",
        "evidenceId": "b2-02-r0p5"
      }
    ]
  },
  {
    "title": "A choir between shifts",
    "topicVi": "Âm nhạc và đời sống ca kíp",
    "wordCount": 540,
    "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"b2-02-r1p1\">At the end of a night shift, the last thing Mina expected to do was sing. A colleague had left a note on her locker inviting her to a new workplace choir. The first rehearsal was at six on Thursday evening. For people in offices upstairs that was the end of the day. For Mina it was the middle of her sleep. She nearly threw the invitation away. Instead, she wrote the hours of her next three shifts on the back and slid it under the organiser's door. Two days later a second note appeared. This time it asked a question: when could she reasonably come?</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"b2-02-r1p2\">The organiser, Luis, had borrowed a hall for a fixed hour each week and had already printed fifty song sheets. He could not afford to hire another room. What he could offer was fifteen minutes in a staff kitchen on Tuesday mornings, after one team finished and before another began. There was no piano there, and the fridge made a low buzzing sound. The first singers kept stopping because they thought one of them was singing the wrong note. Once somebody pointed at the fridge, they laughed and carried on. For their purposes the kitchen was good enough.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"b2-02-r1p3\">Luis had planned to teach everybody the same four songs for a public concert. The kitchen group changed his mind. Two members were happy to sing but did not want to stand on a stage. A third wanted to bring a song she remembered from childhood, although she could write down neither its words nor its tune. Luis recorded her singing it slowly and sent the recording to the group with her permission. A colleague from a different country recognised the melody but knew different words. At the next meeting the group tried both versions, and the concert programme became a less urgent subject.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"b2-02-r1p4\">When the building manager heard that the choir had grown, he asked for numbers to include in a staff report. The Thursday group had a regular list of twenty names. The kitchen group had only eight names on its list, but the names changed as work schedules moved. Counting the people in the room on one particular Tuesday would make the activity look smaller than it was. Adding up every visit would create the opposite impression because regular singers would appear several times. Luis decided to report two figures, the number of different singers in a month and the number of sessions each group had managed to hold.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"b2-02-r1p5\">By spring the choir had given one short performance in the entrance hall. Some members sang, others chose the songs, and Mina quietly arranged chairs before going home to bed. On the printed programme all these jobs were listed together. Nobody claimed that singing had solved the difficulties of shift work. The lasting change was smaller: a few people who previously knew one another only by the initials on a duty sheet could now greet each other by name. When a new manager offered the choir a brighter room at a less convenient time, both groups asked to keep the kitchen. They had learned that a fine room is of limited value if the people who want to use it cannot be there together.</mark></p>",
    "questions": [
      {
        "stem": "Why was the Thursday invitation inconvenient for Mina?",
        "options": [
          "It arrived after the concert.",
          "She worked in a different building.",
          "She normally slept at that hour.",
          "It required her to organise rehearsals."
        ],
        "answer": 2,
        "explainVi": "Sáu giờ tối rơi vào giữa giấc ngủ của người làm ca đêm.",
        "id": "b2-02-q21",
        "qNum": 21,
        "type": "Detail",
        "evidenceId": "b2-02-r1p1"
      },
      {
        "stem": "What did Mina communicate by returning her shift times?",
        "options": [
          "Her schedule was a barrier to joining.",
          "She wished to work in the office.",
          "She could lend the group a hall.",
          "She wanted to conduct on Thursdays."
        ],
        "answer": 0,
        "explainVi": "Ghi giờ ca làm là cách cho Luis thấy trở ngại thời gian.",
        "id": "b2-02-q22",
        "qNum": 22,
        "type": "Inference",
        "evidenceId": "b2-02-r1p1"
      },
      {
        "stem": "What limited Luis's choice of an extra venue?",
        "options": [
          "The piano was broken.",
          "Nobody would print more songs.",
          "The kitchen was locked at night.",
          "His budget could not cover another rental."
        ],
        "answer": 3,
        "explainVi": "Luis không đủ tiền thuê phòng thứ hai.",
        "id": "b2-02-q23",
        "qNum": 23,
        "type": "Detail",
        "evidenceId": "b2-02-r1p2"
      },
      {
        "stem": "Why did the singers initially keep pausing?",
        "options": [
          "They mistook a noise for a singer's error.",
          "They had lost their words.",
          "The other team needed the room.",
          "Luis was recording each attempt."
        ],
        "answer": 0,
        "explainVi": "Tiếng tủ lạnh khiến họ nghĩ có người hát sai nốt.",
        "id": "b2-02-q24",
        "qNum": 24,
        "type": "Cause",
        "evidenceId": "b2-02-r1p2"
      },
      {
        "stem": "How did Luis share the childhood song?",
        "options": [
          "He asked its writer to post the words.",
          "He copied it from the concert programme.",
          "He made an authorised recording.",
          "He sent a photograph of its music."
        ],
        "answer": 2,
        "explainVi": "Luis xin phép ghi âm người nhớ bài hát rồi gửi cho nhóm.",
        "id": "b2-02-q25",
        "qNum": 25,
        "type": "Detail",
        "evidenceId": "b2-02-r1p3"
      },
      {
        "stem": "What did the two sets of lyrics demonstrate?",
        "options": [
          "One singer had memorised the wrong tune.",
          "The concert needed a single language.",
          "A melody could connect different experiences.",
          "The older version had to be discarded."
        ],
        "answer": 2,
        "explainVi": "Hai người từ hai nước nhận ra cùng giai điệu nhưng biết lời khác nhau.",
        "id": "b2-02-q26",
        "qNum": 26,
        "type": "Inference",
        "evidenceId": "b2-02-r1p3"
      },
      {
        "stem": "Why would adding all visits misrepresent participation?",
        "options": [
          "The kitchen had no sign-in sheet.",
          "Some sessions occurred on Thursdays.",
          "New singers attended only in spring.",
          "One regular could be counted repeatedly."
        ],
        "answer": 3,
        "explainVi": "Tổng lượt tính lại cùng người nhiều lần.",
        "id": "b2-02-q27",
        "qNum": 27,
        "type": "Comparison",
        "evidenceId": "b2-02-r1p4"
      },
      {
        "stem": "Which figure accompanied monthly unique singer counts?",
        "options": [
          "Sessions held by each group",
          "Money spent on printing",
          "Songs performed without a piano",
          "Average shift length"
        ],
        "answer": 0,
        "explainVi": "Luis báo thêm số buổi mỗi nhóm tổ chức được.",
        "id": "b2-02-q28",
        "qNum": 28,
        "type": "Detail",
        "evidenceId": "b2-02-r1p4"
      },
      {
        "stem": "What did listing all the jobs on the programme suggest?",
        "options": [
          "Only trained singers could perform.",
          "Every member attended every session.",
          "Contributions away from the stage mattered.",
          "The manager chose the songs."
        ],
        "answer": 2,
        "explainVi": "Mina kê ghế và người chọn bài đều được ghi tên bên cạnh người hát.",
        "id": "b2-02-q29",
        "qNum": 29,
        "type": "Attitude",
        "evidenceId": "b2-02-r1p5"
      },
      {
        "stem": "Why did the groups turn down the brighter room?",
        "options": [
          "It was too small for a piano.",
          "They disliked the new manager.",
          "It had no entrance hall.",
          "Its timetable made meeting harder."
        ],
        "answer": 3,
        "explainVi": "Căn phòng tốt hơn nhưng thời gian kém phù hợp khiến thành viên khó có mặt cùng nhau.",
        "id": "b2-02-q30",
        "qNum": 30,
        "type": "Inference",
        "evidenceId": "b2-02-r1p5"
      }
    ]
  },
  {
    "title": "Waiting for shade",
    "topicVi": "Không gian công cộng mùa nóng",
    "wordCount": 536,
    "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"b2-02-r2p1\">A small square in Westmere had six benches and no shortage of people passing through it. Nevertheless, on summer afternoons most of the benches were empty. A councillor suggested moving three of them to a nearby sports ground, where parents often had to stand during matches. Before the move went ahead, an apprentice gardener named Ruth asked for a week to watch the square. She had spent several lunch breaks standing in the narrow shadow of a building while an empty bench shone in the sunshine just a few steps away. From her point of view, the square had plenty of seats but very few places to sit.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"b2-02-r2p2\">At first Ruth marked the position of each patch of shade on a map at noon. The picture looked encouraging because two benches lay entirely inside a shadow. By the time an afternoon bus arrived with shoppers returning from town, however, that shadow had moved across the paving stones and halfway up a wall. A photograph taken at noon could therefore answer a different question from the one the councillor needed to ask. Ruth returned at the times the buses arrived. This time she wrote down where people waited as well as whether they sat down. Several stood behind a tall noticeboard, although they could not see the bus stop from there.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"b2-02-r2p3\">Planting trees seemed an obvious response, and the local newspaper published a drawing of the square with six mature trees. A nursery owner gently pointed out that the drawing showed the square as it might look in fifteen years. Young trees would need water and protection long before their branches were wide enough to shelter a family. The council could still plant them, she said, but a person arriving next July would need a different answer. An offer from a local café to lend two large umbrellas for the summer gave Ruth a way to test a temporary arrangement.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"b2-02-r2p4\">The first umbrella was set over a bench beside the noticeboard. The second went next to the path leading to the shops. People immediately used both, but a delivery worker pointed out that the second umbrella forced him to push his trolley onto the grass. Moving it closer to the bench solved that problem and created another: a person sitting at one end could no longer see an approaching bus. After several small adjustments, the workers painted a mark where the stand should go. Staff could then put it back in the same place each morning without having to repeat the whole experiment.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"b2-02-r2p5\">In September the councillor visited again. None of the benches had moved to the sports ground. Instead of announcing that the problem there had been solved, the council opened a separate discussion with the parents who used it. In the square, two young trees were planted and the café agreed to lend its umbrellas again the following year. Ruth's notebook remained in the parks office. The first page contained her original map of the square at noon; the last listed the times of buses, deliveries and watering rounds. Between those pages an argument about the number of benches had become a practical question about who could use a particular seat at a particular time.</mark></p>",
    "questions": [
      {
        "stem": "What did Ruth mean by having seats but few places to sit?",
        "options": [
          "Sun exposure made the seats unattractive.",
          "Most benches needed repairs.",
          "The seats were reserved for parents.",
          "Shoppers preferred standing on buses."
        ],
        "answer": 0,
        "explainVi": "Ruth đứng trong bóng râm dù ghế ngay gần đó vì ghế ở ngoài nắng.",
        "id": "b2-02-q31",
        "qNum": 31,
        "type": "Contrast",
        "evidenceId": "b2-02-r2p1"
      },
      {
        "stem": "Who was expected to benefit if benches were removed?",
        "options": [
          "People waiting behind the noticeboard",
          "Nursery workers",
          "Parents at sports matches",
          "Shoppers in the square"
        ],
        "answer": 2,
        "explainVi": "Phụ huynh phải đứng xem trận đấu ở sân thể thao.",
        "id": "b2-02-q32",
        "qNum": 32,
        "type": "Detail",
        "evidenceId": "b2-02-r2p1"
      },
      {
        "stem": "Why did Ruth start visiting at bus arrival times?",
        "options": [
          "Noon shade did not represent conditions shoppers met.",
          "Bus drivers had requested interviews.",
          "The map had no noticeboard.",
          "Deliveries took place only at noon."
        ],
        "answer": 0,
        "explainVi": "Bóng mát đã dời khi khách mua sắm đi xe buýt về.",
        "id": "b2-02-q33",
        "qNum": 33,
        "type": "Method",
        "evidenceId": "b2-02-r2p2"
      },
      {
        "stem": "What did waiting behind the noticeboard reveal?",
        "options": [
          "People wanted to read notices.",
          "The buses arrived too early.",
          "The pavement had been closed.",
          "Some people accepted a poorer view for shade."
        ],
        "answer": 3,
        "explainVi": "Họ đứng nơi có bóng dù không nhìn thấy trạm.",
        "id": "b2-02-q34",
        "qNum": 34,
        "type": "Inference",
        "evidenceId": "b2-02-r2p2"
      },
      {
        "stem": "Why mention fifteen years in discussing the drawing?",
        "options": [
          "To date an old newspaper photograph",
          "To estimate the cost of moving benches",
          "To distinguish mature shade from immediate relief",
          "To set a deadline for planting"
        ],
        "answer": 2,
        "explainVi": "Tranh vẽ cây đã lớn; cây mới trồng chưa thể che cho người đến mùa hè sau.",
        "id": "b2-02-q35",
        "qNum": 35,
        "type": "Purpose",
        "evidenceId": "b2-02-r2p3"
      },
      {
        "stem": "What did the café's offer allow Ruth to do?",
        "options": [
          "Buy mature trees",
          "Move the sports ground",
          "Try an interim source of shade",
          "Employ a gardener for fifteen years"
        ],
        "answer": 2,
        "explainVi": "Hai ô che cho phép thử giải pháp tạm thời trong mùa hè.",
        "id": "b2-02-q36",
        "qNum": 36,
        "type": "Detail",
        "evidenceId": "b2-02-r2p3"
      },
      {
        "stem": "Which problem came to light after the second umbrella was moved?",
        "options": [
          "It blocked a seated person's view of a bus.",
          "The trolley could no longer reach the grass.",
          "People stopped using both benches.",
          "The noticeboard fell over."
        ],
        "answer": 0,
        "explainVi": "Dời ô xử lý lối xe đẩy nhưng che tầm nhìn từ đầu ghế.",
        "id": "b2-02-q37",
        "qNum": 37,
        "type": "Sequence",
        "evidenceId": "b2-02-r2p4"
      },
      {
        "stem": "What was the pavement mark for?",
        "options": [
          "Reserving space for an extra tree",
          "Guiding shoppers to the bus",
          "Showing the width of a trolley",
          "Restoring the tested position each day"
        ],
        "answer": 3,
        "explainVi": "Nhân viên đặt chân ô đúng chỗ đã thử mà không phải điều chỉnh lại.",
        "id": "b2-02-q38",
        "qNum": 38,
        "type": "Purpose",
        "evidenceId": "b2-02-r2p4"
      },
      {
        "stem": "How did the council respond to parents at the sports ground?",
        "options": [
          "It sent all six benches.",
          "It began a separate discussion with them.",
          "It offered them the café umbrellas.",
          "It told them to use the square."
        ],
        "answer": 1,
        "explainVi": "Nhu cầu ở sân vẫn còn nên hội đồng mở cuộc trao đổi riêng.",
        "id": "b2-02-q39",
        "qNum": 39,
        "type": "Detail",
        "evidenceId": "b2-02-r2p5"
      },
      {
        "stem": "Which description best captures the change in Ruth's investigation?",
        "options": [
          "From transport planning to growing trees",
          "From a shopping survey to a sports petition",
          "From counting furniture to understanding when it is usable",
          "From hiring staff to reducing bus fares"
        ],
        "answer": 2,
        "explainVi": "Sổ ban đầu ghi ghế và bóng râm, cuối cùng xét cả lịch xe, giao hàng và sử dụng thực tế.",
        "id": "b2-02-q40",
        "qNum": 40,
        "type": "Main idea",
        "evidenceId": "b2-02-r2p5"
      }
    ]
  }
]];
}

{
  const exam = window.VSTEP_EXAMS_B2.find(e => e.id === "b2-03");
  const recordings = [
  {
    "part": 0,
    "id": "b2-03-extra0",
    "title": "Charging bay",
    "lines": [
      {
        "speaker": "Attendant",
        "en": "Bay four is out of use until tomorrow. If you booked it, the same code opens bay six, on the other side of the ramp. Your reservation time hasn't changed.",
        "vi": "Ô số bốn ngừng dùng tới mai. Nếu đã đặt ô đó, mã cũ mở được ô sáu bên kia dốc, giờ đặt giữ nguyên."
      }
    ],
    "questions": [
      {
        "stem": "What should the driver change?",
        "options": [
          "The booking code",
          "The arrival time",
          "The reservation date",
          "The bay used"
        ],
        "answer": 3,
        "explainVi": "Giữ mã và giờ nhưng chuyển từ ô bốn sang ô sáu.",
        "qNum": 13
      }
    ]
  },
  {
    "part": 0,
    "id": "b2-03-extra1",
    "title": "Bus ticket trial",
    "lines": [
      {
        "speaker": "Driver",
        "en": "Tap your trial pass when you get on and again when you leave. You won't pay twice. The second tap tells our planners where passengers finish their journeys.",
        "vi": "Chạm thẻ thử nghiệm cả lúc lên lẫn lúc xuống. Không bị tính phí hai lần; lần sau cho biết khách kết thúc hành trình ở đâu."
      }
    ],
    "questions": [
      {
        "stem": "Why is a second tap requested?",
        "options": [
          "To request the next stop",
          "To collect a return fare",
          "To renew the pass",
          "To identify where passengers get off"
        ],
        "answer": 3,
        "explainVi": "Lần chạm khi xuống ghi điểm kết thúc chuyến.",
        "qNum": 14
      }
    ]
  },
  {
    "part": 0,
    "id": "b2-03-extra2",
    "title": "Window samples",
    "lines": [
      {
        "speaker": "Host",
        "en": "The window display in our energy centre is hands-on. Try opening each sample, but leave the coloured stickers in place. The numbers on them match the descriptions in your booklet.",
        "vi": "Khu mẫu cửa sổ cho phép mở thử từng mẫu nhưng đừng bóc nhãn màu. Số trên nhãn khớp mô tả trong tập hướng dẫn."
      }
    ],
    "questions": [
      {
        "stem": "Why must the stickers remain attached?",
        "options": [
          "They keep the windows shut.",
          "They show the selling price.",
          "They identify the visitors.",
          "They link samples to written descriptions."
        ],
        "answer": 3,
        "explainVi": "Số nhãn tương ứng phần mô tả trong sách.",
        "qNum": 15
      }
    ]
  },
  {
    "part": 0,
    "id": "b2-03-extra3",
    "title": "Evening train",
    "lines": [
      {
        "speaker": "Conductor",
        "en": "Passengers with folding bicycles may stay in this carriage once the bikes are folded. Full-size bicycles belong at the rear today; the usual cycle space at the front is carrying replacement seats.",
        "vi": "Khách có xe gấp được ở toa này nếu gấp xe. Xe cỡ thường hôm nay phải để cuối tàu vì chỗ đầu tàu đang chở ghế thay thế."
      }
    ],
    "questions": [
      {
        "stem": "Where should an unfolded full-size bicycle go today?",
        "options": [
          "In the front cycle space",
          "In the station building",
          "Beside any empty seat",
          "At the rear of the train"
        ],
        "answer": 3,
        "explainVi": "Chỗ thường dùng phía trước đang chở ghế nên xe lớn để cuối tàu.",
        "qNum": 16
      }
    ]
  },
  {
    "part": 0,
    "id": "b2-03-extra4",
    "title": "Lamp exchange",
    "lines": [
      {
        "speaker": "Organiser",
        "en": "For our lamp exchange, bring the old bulb in its box if you still have it. No box? A photo of the writing on its base will help us choose the right replacement. Please leave your lamp at home.",
        "vi": "Khi đổi bóng hãy mang bóng trong hộp cũ nếu còn. Nếu mất hộp, ảnh chụp chữ ở đế giúp chọn đúng loại. Để đèn ở nhà."
      }
    ],
    "questions": [
      {
        "stem": "What will help identify a bulb when its box is missing?",
        "options": [
          "A photograph of its base markings",
          "The whole lamp",
          "A picture of the room",
          "A copy of the electricity bill"
        ],
        "answer": 0,
        "explainVi": "Chụp chữ trên đế bóng để xác định loại thay thế.",
        "qNum": 17
      }
    ]
  },
  {
    "part": 1,
    "id": "b2-03-extra5",
    "title": "An electric delivery round",
    "lines": [
      {
        "speaker": "Mai",
        "en": "The new van still had plenty of charge after my morning round. I think we could add the hill district tomorrow.",
        "vi": "Xe mới chạy tuyến sáng xong vẫn dư điện. Mai mình có thể thêm khu đồi."
      },
      {
        "speaker": "Jon",
        "en": "Today the boxes were mostly empty jars going back to the supplier. Tomorrow we're delivering full jars. I'd try the old route once with that load before promising another district.",
        "vi": "Hôm nay chủ yếu chở lọ rỗng trả nhà cung cấp. Mai chở lọ đầy. Nên thử tuyến cũ với tải đó rồi mới hứa đi thêm khu."
      },
      {
        "speaker": "Mai",
        "en": "Fair point. At least the quiet motor means we can start earlier without waking anyone.",
        "vi": "Cũng đúng. Ít nhất động cơ êm cho phép khởi hành sớm mà không đánh thức ai."
      },
      {
        "speaker": "Jon",
        "en": "The motor isn't what Mrs Lane hears. It's the metal ramp hitting the pavement. She was nice about it, but she did ask us to lower it by hand.",
        "vi": "Bà Lane không nghe động cơ mà nghe tiếng dốc kim loại đập vỉa hè. Bà nói nhẹ nhàng nhưng nhờ mình hạ dốc bằng tay."
      },
      {
        "speaker": "Mai",
        "en": "Right. I'll note the charge at the start and finish, and the weight we carried. Then we'll have something firmer than my impression.",
        "vi": "Được. Mình ghi mức điện lúc đi và lúc về cùng trọng lượng hàng để có cơ sở hơn cảm giác của mình."
      }
    ],
    "questions": [
      {
        "stem": "Why is Mai optimistic about adding another district?",
        "options": [
          "The road has been widened.",
          "The hill route has fewer stops.",
          "The supplier offered another van.",
          "The van finished with charge to spare."
        ],
        "answer": 3,
        "explainVi": "Sau vòng sáng xe còn dư điện nên Mai lạc quan.",
        "qNum": 18
      },
      {
        "stem": "What makes tomorrow's round different?",
        "options": [
          "The jars will contain goods.",
          "The supplier will drive.",
          "The district will be closed.",
          "The van will lose its ramp."
        ],
        "answer": 0,
        "explainVi": "Hôm nay lọ rỗng, ngày mai lọ đầy nên tải khác.",
        "qNum": 19
      },
      {
        "stem": "What disturbed Mrs Lane?",
        "options": [
          "Early voices",
          "A warning bell",
          "The van motor",
          "The ramp striking the pavement"
        ],
        "answer": 3,
        "explainVi": "Bà nghe tiếng dốc kim loại đập xuống.",
        "qNum": 20
      },
      {
        "stem": "What information will Mai add to the battery readings?",
        "options": [
          "The number of sleeping residents",
          "The cost of the jars",
          "The load weight",
          "The height of every pavement"
        ],
        "answer": 2,
        "explainVi": "Mai sẽ ghi cả trọng lượng đã chở.",
        "qNum": 21
      }
    ]
  },
  {
    "part": 1,
    "id": "b2-03-extra6",
    "title": "A sign for the cycle lane",
    "lines": [
      {
        "speaker": "Tom",
        "en": "Visitors keep turning into the staff car park instead of following our cycle lane. I can order a bigger sign.",
        "vi": "Khách cứ rẽ vào bãi xe nhân viên thay vì theo làn xe đạp. Mình có thể đặt biển lớn hơn."
      },
      {
        "speaker": "Lea",
        "en": "I rode here yesterday. The sign is perfectly readable once you've turned. Before the turn a hedge hides it. Why not move it back towards the corner?",
        "vi": "Hôm qua mình đạp tới. Rẽ xong thì biển rõ; trước chỗ rẽ bị hàng rào cây che. Hay dời biển về gần góc?"
      },
      {
        "speaker": "Tom",
        "en": "That corner belongs to the bakery. We can't dig a post in without asking. Could we test the position first?",
        "vi": "Góc đó thuộc tiệm bánh. Không thể đào cột khi chưa hỏi. Mình thử vị trí trước được không?"
      },
      {
        "speaker": "Lea",
        "en": "The baker offered to put a paper arrow in his window for a week. I would count wrong turns before and after, at the same time of day.",
        "vi": "Chủ tiệm đề nghị dán mũi tên giấy ở cửa sổ một tuần. Mình sẽ đếm lượt rẽ nhầm trước và sau vào cùng giờ."
      },
      {
        "speaker": "Tom",
        "en": "Let's avoid Saturday. There's a street fair, and people will be using the car park entrance to reach the stalls on purpose.",
        "vi": "Tránh thứ Bảy vì có hội chợ, khách sẽ cố ý đi lối bãi xe để đến quầy."
      }
    ],
    "questions": [
      {
        "stem": "What does Lea identify as the problem with the present sign?",
        "options": [
          "Its lettering is too small.",
          "It points to the wrong street.",
          "It is hidden before the decision point.",
          "Its colours match the bakery."
        ],
        "answer": 2,
        "explainVi": "Hàng rào che biển trước khi người đi xe phải quyết định rẽ.",
        "qNum": 22
      },
      {
        "stem": "Why can't Tom immediately install a new post?",
        "options": [
          "The land belongs to the bakery.",
          "The cycle lane is unfinished.",
          "The sign has not been printed.",
          "He has no accurate counts."
        ],
        "answer": 0,
        "explainVi": "Đất của tiệm bánh nên cần được phép đào.",
        "qNum": 23
      },
      {
        "stem": "What would the paper arrow test?",
        "options": [
          "Whether an earlier visible cue reduces wrong turns",
          "Whether visitors like street fairs",
          "Whether the hedge grows quickly",
          "Whether the car park needs more places"
        ],
        "answer": 0,
        "explainVi": "Đặt mũi tên ở vị trí mới và so lượt rẽ nhầm.",
        "qNum": 24
      },
      {
        "stem": "Why exclude Saturday's traffic from the comparison?",
        "options": [
          "The baker closes every Saturday.",
          "The hedge will be cut.",
          "The cycle lane will be painted.",
          "Some apparent wrong turns will be intentional."
        ],
        "answer": 3,
        "explainVi": "Khách hội chợ cố ý dùng lối bãi xe để tới quầy.",
        "qNum": 25
      }
    ]
  },
  {
    "part": 2,
    "id": "b2-03-extra7",
    "title": "A warm room above the shop",
    "lines": [
      {
        "speaker": "Speaker",
        "en": "Our first winter in the room above the bookshop was uncomfortable. The thermometer on the wall said twenty degrees, yet anyone sitting by the window reached for a coat. I assumed we needed a larger heater. The shop owner suggested moving the thermometer instead. Beside the window it gave a much lower reading. That didn't tell us exactly how to fix the room, but it explained why two people could disagree honestly about how warm it was. We borrowed a heavy curtain and closed it before sunset. For a week I recorded the reading at the same chair each evening. I nearly announced that the curtain had solved everything, until I noticed that the outdoor temperature had risen during the trial. We kept recording when the cold weather returned. The chair still felt better with the curtain closed, though mornings remained chilly. Our next change cost nothing: we moved the reading group to the far table and used the cooler corner for storing books. My advice is to describe the activity you want to make comfortable before buying equipment. A room may have several different climates at once.",
        "vi": "Mùa đông đầu trong phòng trên tiệm sách rất khó chịu. Nhiệt kế trên tường chỉ hai mươi độ nhưng ai ngồi cạnh cửa sổ đều cần áo khoác. Tôi định mua máy sưởi lớn hơn. Chủ tiệm bảo dời nhiệt kế; gần cửa sổ số đo thấp hơn nhiều. Vậy nên hai người có thể cảm thấy khác nhau. Chúng tôi mượn rèm dày, đóng trước hoàng hôn và đo ở cùng ghế mỗi tối một tuần. Tôi suýt kết luận rèm đã giải quyết tất cả thì nhận ra ngoài trời cũng ấm lên. Khi trời lạnh lại chúng tôi tiếp tục ghi. Đóng rèm ghế vẫn dễ chịu hơn dù buổi sáng còn lạnh. Rồi chúng tôi dời nhóm đọc tới bàn phía xa và để sách ở góc lạnh hơn. Nên xác định hoạt động cần được thoải mái trước khi mua thiết bị vì trong một phòng có thể có nhiều mức nhiệt."
      }
    ],
    "questions": [
      {
        "stem": "What did the speaker first think the room required?",
        "options": [
          "New shelves",
          "A smaller table",
          "A more powerful heater",
          "Another window"
        ],
        "answer": 2,
        "explainVi": "Người nói ban đầu cho rằng phải mua máy sưởi lớn hơn.",
        "qNum": 26
      },
      {
        "stem": "What did moving the thermometer demonstrate?",
        "options": [
          "The instrument was broken.",
          "The wall needed repair.",
          "Temperature depended on location in the room.",
          "Coats prevented accurate readings."
        ],
        "answer": 2,
        "explainVi": "Ở cửa sổ số đo thấp hơn hẳn trên tường.",
        "qNum": 27
      },
      {
        "stem": "Why hesitate to credit the curtain after the first week?",
        "options": [
          "The weather outdoors had also become warmer.",
          "The chair had been moved each night.",
          "The thermometer had disappeared.",
          "Nobody had closed the curtain."
        ],
        "answer": 0,
        "explainVi": "Nhiệt ngoài trời tăng là một lời giải thích khác.",
        "qNum": 28
      },
      {
        "stem": "What was moved to the colder corner?",
        "options": [
          "A heater",
          "The reading group",
          "The far table",
          "Books for storage"
        ],
        "answer": 3,
        "explainVi": "Nhóm đọc chuyển ra xa, góc mát dùng chứa sách.",
        "qNum": 29
      },
      {
        "stem": "Which advice best reflects the speaker's experience?",
        "options": [
          "Buy a heater before collecting data.",
          "Use the same furniture in every season.",
          "Take readings only at sunset.",
          "Start by considering how the space is used."
        ],
        "answer": 3,
        "explainVi": "Cần xác định hoạt động và vị trí cần thoải mái trước khi mua thiết bị.",
        "qNum": 30
      }
    ]
  },
  {
    "part": 2,
    "id": "b2-03-extra8",
    "title": "Counting journeys on market day",
    "lines": [
      {
        "speaker": "Planner",
        "en": "When our town introduced a small electric shuttle on market days, we counted every passenger boarding it. In the first month we recorded a thousand boardings. The local newsletter called that a thousand car trips saved. I wish it were that simple. One woman told me she used to walk to the market and now took the shuttle home with her shopping. Another used to drive her father there, return home, and drive back later to collect him. If he could manage the shuttle both ways, the family might avoid several car journeys in one day. We needed to ask about the trip people would otherwise have made. Even that question needed care. A man who answered 'car' was a passenger in a neighbour's car which would go to market anyway. We added a question about whether the vehicle itself would stay at home. A few people found the survey too long, so we interviewed a different small group each week rather than questioning everyone on every ride. Our report still gives the boarding total. It shows use of the service and helps us choose a suitable vehicle size. We now publish a separate estimate of car travel avoided, with an explanation of how uncertain it is.",
        "vi": "Khi thị trấn mở xe trung chuyển điện ngày họp chợ, tháng đầu có nghìn lượt lên xe. Bản tin gọi đó là nghìn chuyến ô tô giảm được. Một phụ nữ trước kia đi bộ nay đi xe về cùng hàng mua. Người khác thường lái đưa bố tới, về nhà rồi lái lại đón. Nếu bố đi xe trung chuyển hai chiều, gia đình có thể bớt nhiều lượt xe. Chúng tôi cần hỏi trước đó người ta sẽ đi thế nào. Một người trả lời đi ô tô nhưng thực ra đi nhờ xe hàng xóm vốn vẫn ra chợ. Chúng tôi hỏi thêm liệu chiếc xe có ở nhà không. Có người thấy khảo sát dài nên mỗi tuần chỉ hỏi một nhóm nhỏ khác nhau. Báo cáo vẫn ghi lượt khách để biết mức sử dụng và chọn kích cỡ xe, còn ước tính đi ô tô tránh được ghi riêng kèm mức độ không chắc chắn."
      }
    ],
    "questions": [
      {
        "stem": "What did the newsletter assume about each boarding?",
        "options": [
          "It occurred on a return trip.",
          "It represented a new visitor.",
          "It paid for a whole ticket.",
          "It replaced a car journey."
        ],
        "answer": 3,
        "explainVi": "Bản tin đồng nhất nghìn lượt lên xe với nghìn chuyến ô tô được tránh.",
        "qNum": 31
      },
      {
        "stem": "Which passenger previously made the trip on foot?",
        "options": [
          "The woman taking shopping home",
          "The man's father",
          "The neighbour driving to market",
          "The newsletter editor"
        ],
        "answer": 0,
        "explainVi": "Người phụ nữ trước đây đi bộ, nay đi xe khi mang đồ về.",
        "qNum": 32
      },
      {
        "stem": "Why ask whether a vehicle would stay at home?",
        "options": [
          "To measure parking fees",
          "To select interview times",
          "A shared car might still make the trip.",
          "Every passenger owned a car."
        ],
        "answer": 2,
        "explainVi": "Xe hàng xóm vẫn đi chợ dù người đi nhờ đổi phương tiện.",
        "qNum": 33
      },
      {
        "stem": "How did the planners reduce the burden of the survey?",
        "options": [
          "They interviewed different small groups over time.",
          "They stopped asking about cars.",
          "They questioned only drivers' relatives.",
          "They asked everyone only on return trips."
        ],
        "answer": 0,
        "explainVi": "Mỗi tuần hỏi một nhóm nhỏ thay vì mọi khách trên mọi lượt.",
        "qNum": 34
      },
      {
        "stem": "What use remains for the boarding total?",
        "options": [
          "Proving precise emissions savings",
          "Calculating the price of cars",
          "Predicting every passenger's route",
          "Choosing an appropriate shuttle capacity"
        ],
        "answer": 3,
        "explainVi": "Lượt lên cho biết mức sử dụng và hỗ trợ chọn kích cỡ xe.",
        "qNum": 35
      }
    ]
  }
];
  for (const {part, ...recording} of recordings) exam.listening[part].recordings.push(recording);
  exam.listening.forEach((p,i)=>{ p.partLabel = ["Part 1 • Thông báo ngắn","Part 2 • Hội thoại","Part 3 • Bài nói"][i]; });
  exam.reading = [exam.reading, ...[
  {
    "title": "The ferry that waited for a bicycle",
    "topicVi": "Kết nối phà và xe đạp",
    "wordCount": 517,
    "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"b2-03-r0p1\">In the harbour town of Linwell, a narrow ferry crossed the river every twenty minutes. The journey took only four minutes, but the road bridge was six kilometres upstream. For someone cycling to work on the opposite bank, the ferry could turn a long, noisy ride into a short and pleasant one. Yet few passengers brought bicycles. When the operator offered a week of free bicycle tickets, the number rose on Saturday and immediately fell again on Monday. A poster celebrating the Saturday figures was ready for printing when the ticket clerk asked whether anybody had spoken to a person who actually worked across the river.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"b2-03-r0p2\">The clerk introduced the manager to Bea, who cleaned offices in a building close to the opposite landing. Bea had tried the ferry once. Her shift began at seven, and the first boat was due to reach the far bank at ten minutes to seven. That looked generous on a timetable. In practice cyclists had to wait for foot passengers to leave before they could turn their bikes around on the narrow deck. By the time Bea unlocked the office door she was late. Paying less for the crossing would not solve that problem. She needed to know when she could be on the road again.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"b2-03-r0p3\">The crew suggested boarding bicycles last so that they would be nearest the exit. A trial showed that this worked when there were one or two bikes. With six bikes, however, handlebars caught on each other, and a parent carrying a folded pushchair found the doorway blocked. Rather than making all passengers learn a complicated order, a deckhand drew two outlines on the floor to show how the first pair of bicycles should face. The next pair faced the opposite way. Cyclists could see the pattern before they stepped aboard, and the crew could still leave a clear route to the door.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"b2-03-r0p4\">The operator also tried moving the first departure five minutes earlier. This helped Bea, but a passenger arriving on the first inland bus missed the connection by a minute. On paper the bus and ferry now offered faster journeys separately. Together they had made one person's journey twenty minutes longer. The two operators eventually agreed to keep the original departure on days when the early bus ran. On those days the crew opened the boarding gate sooner and used the marked spaces to speed up unloading. Bea tried the service for another week before deciding whether to buy a monthly ticket.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"b2-03-r0p5\">When the figures were published, Saturday remained the busiest day for bicycles. That was hardly surprising: families going to the beach were more numerous than office cleaners travelling before seven. A smaller number mattered more to the manager. Of the nine cyclists who tried the early ferry in the final week, seven returned at least three times. Their repeat journeys did not prove the new arrangements would suit every commuter. They did suggest that a link in a daily journey must be judged by how it fits the parts on either side of it, not simply by the minutes spent on board.</mark></p>",
    "questions": [
      {
        "stem": "Why was the ferry attractive in principle to a cyclist?",
        "options": [
          "The bridge required a considerable detour.",
          "It operated throughout the night.",
          "Bicycles were always carried free.",
          "The town had no road crossing."
        ],
        "answer": 0,
        "explainVi": "Cầu đường bộ cách sáu kilômét về thượng nguồn.",
        "id": "b2-03-q11",
        "qNum": 11,
        "type": "Detail",
        "evidenceId": "b2-03-r0p1"
      },
      {
        "stem": "Why did the clerk question the Saturday poster?",
        "options": [
          "The ferry did not run on Saturdays.",
          "It showed the wrong price.",
          "Weekend demand might not reflect commuting needs.",
          "Office staff had asked for a larger poster."
        ],
        "answer": 2,
        "explainVi": "Số xe tăng cuối tuần nhưng giảm ngay thứ Hai nên chưa giải thích nhu cầu đi làm.",
        "id": "b2-03-q12",
        "qNum": 12,
        "type": "Inference",
        "evidenceId": "b2-03-r0p1"
      },
      {
        "stem": "Why did the scheduled arrival time mislead Bea?",
        "options": [
          "The office had changed its shift.",
          "The timetable referred to buses.",
          "Cyclists needed extra time to get off.",
          "She had to buy a ticket on arrival."
        ],
        "answer": 2,
        "explainVi": "Cô phải đợi người đi bộ xuống rồi mới xoay xe trên boong hẹp.",
        "id": "b2-03-q13",
        "qNum": 13,
        "type": "Detail",
        "evidenceId": "b2-03-r0p2"
      },
      {
        "stem": "What mattered more to Bea than a cheaper fare?",
        "options": [
          "A seat near a window",
          "A later start at the harbour",
          "A sheltered deck",
          "Predictable arrival at work"
        ],
        "answer": 3,
        "explainVi": "Giảm giá không khắc phục chuyện vào ca trễ.",
        "id": "b2-03-q14",
        "qNum": 14,
        "type": "Inference",
        "evidenceId": "b2-03-r0p2"
      },
      {
        "stem": "Why did boarding bicycles last have limited success?",
        "options": [
          "Several handlebars could become tangled.",
          "The first two cyclists missed the boat.",
          "Pushchairs had to be unfolded.",
          "The deck was slippery in rain."
        ],
        "answer": 0,
        "explainVi": "Sáu xe làm tay lái mắc nhau và chắn lối ra.",
        "id": "b2-03-q15",
        "qNum": 15,
        "type": "Cause",
        "evidenceId": "b2-03-r0p3"
      },
      {
        "stem": "What did the outlines help cyclists do?",
        "options": [
          "Buy the right ticket",
          "Choose a later crossing",
          "Position bikes in alternating directions",
          "Identify seats reserved for families"
        ],
        "answer": 2,
        "explainVi": "Cặp xe kế tiếp quay ngược chiều cặp trước để không vướng nhau.",
        "id": "b2-03-q16",
        "qNum": 16,
        "type": "Purpose",
        "evidenceId": "b2-03-r0p3"
      },
      {
        "stem": "Why did one passenger lose twenty minutes?",
        "options": [
          "The bus took a longer road.",
          "The operator cancelled all early buses.",
          "Boarding was delayed by twenty minutes.",
          "A slightly earlier ferry broke a connection."
        ],
        "answer": 3,
        "explainVi": "Người đi chuyến buýt đầu lỡ phà một phút và phải đợi chuyến sau.",
        "id": "b2-03-q17",
        "qNum": 17,
        "type": "Inference",
        "evidenceId": "b2-03-r0p4"
      },
      {
        "stem": "What happened on days with an early connecting bus?",
        "options": [
          "Cyclists travelled without tickets.",
          "The bus left five minutes sooner.",
          "The ferry skipped an intermediate stop.",
          "The original sailing time was retained."
        ],
        "answer": 3,
        "explainVi": "Hai đơn vị giữ giờ phà cũ, mở cổng lên sớm hơn.",
        "id": "b2-03-q18",
        "qNum": 18,
        "type": "Detail",
        "evidenceId": "b2-03-r0p4"
      },
      {
        "stem": "What did the seven returning cyclists indicate?",
        "options": [
          "Some early riders found the service usable repeatedly.",
          "Seven people had bought monthly tickets.",
          "Most weekend visitors cleaned offices.",
          "Every early passenger arrived on time."
        ],
        "answer": 0,
        "explainVi": "Bảy trong chín người quay lại ít nhất ba lần; đây là dấu hiệu sử dụng thường xuyên.",
        "id": "b2-03-q19",
        "qNum": 19,
        "type": "Evidence",
        "evidenceId": "b2-03-r0p5"
      },
      {
        "stem": "How should this transport link be assessed?",
        "options": [
          "By the speed of the boat alone",
          "By the largest daily passenger count",
          "By its fit with the whole journey",
          "By the distance to the beach"
        ],
        "answer": 2,
        "explainVi": "Kết bài nhấn mạnh cả chặng trước và sau khi lên phà.",
        "id": "b2-03-q20",
        "qNum": 20,
        "type": "Main idea",
        "evidenceId": "b2-03-r0p5"
      }
    ]
  },
  {
    "title": "Whose sunshine is it?",
    "topicVi": "Điện mặt trời trong nhà thuê",
    "wordCount": 533,
    "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"b2-03-r1p1\">The residents of Orchard Court could see the flat roof of their building from the hill behind it. On a clear afternoon it was the brightest part of the street. When their landlord announced plans to cover it with solar panels, the drawing in the entrance hall showed yellow arrows leading down towards the flats. Several residents naturally assumed that their own electricity bills would fall. At the first meeting, however, the engineer explained that the wires in the drawing ended at a different meter. The panels would supply the lights in the stairs, the shared laundry and the lift. The arrows were accurate enough as a picture of the building, but less useful as a picture of the bills.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"b2-03-r1p2\">For the landlord, the arrangement had a practical advantage. Installing a separate connection to every flat would mean extra work inside people's homes. Supplying shared equipment could be done largely from outside. For residents, the benefit was less direct. They paid for shared electricity through a yearly service charge which also covered cleaning and repairs. Even if the electricity part fell, the whole charge might rise in a year when the lift needed expensive work. A tenant called Sara asked the landlord to list the cost of shared electricity separately so that people could see what the panels were doing.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"b2-03-r1p3\">During the first sunny month, the new display in the entrance hall showed a disappointing result. At midday the panels were producing plenty of power, but the building was using very little of it. The lift was quiet, the stair lights were off and most laundry cycles took place after dinner. Someone proposed asking residents to stay at home and wash clothes at noon. Sara pointed out that many people worked away from the building, including the people most concerned about their bills. A scheme that depended on them changing their working hours was unlikely to be popular.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"b2-03-r1p4\">The caretaker offered another idea. He normally washed the heavy cloths used for cleaning the building at the end of his shift. Moving that job to lunchtime was easy because he was already there. Residents who wanted to use a machine during the day could still book one; only one of the three machines was needed for the cloths. A notice beside the display explained the change and invited suggestions. One resident asked whether the new arrangement meant running a machine half empty whenever the sun came out. The caretaker replied that he would wait until there was a full load: using available sunlight was not a reason to wash clean cloths.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"b2-03-r1p5\">At the end of the year the landlord sent two figures to each household. One showed the amount spent on shared electricity. The other was an estimate of what that electricity would have cost at the same prices without the panels. Sara preferred this comparison to the old habit of comparing one year's bill with the previous year's, because prices could change between years. She still wanted the next drawing in the entrance hall to show the meter. The project had made better use of the roof, but the residents' most difficult task had been learning which questions to ask about the arrows.</mark></p>",
    "questions": [
      {
        "stem": "What impression did the yellow arrows initially create?",
        "options": [
          "Individual flats would receive solar power.",
          "Only the lift would use electricity.",
          "The roof would be painted yellow.",
          "The landlord would remove the meters."
        ],
        "answer": 0,
        "explainVi": "Mũi tên hướng về căn hộ khiến cư dân tưởng hóa đơn riêng sẽ giảm.",
        "id": "b2-03-q21",
        "qNum": 21,
        "type": "Inference",
        "evidenceId": "b2-03-r1p1"
      },
      {
        "stem": "Which facility was connected to the solar meter?",
        "options": [
          "Every resident's cooker",
          "The shops across the street",
          "The communal laundry",
          "Only flats on the top floor"
        ],
        "answer": 2,
        "explainVi": "Đồng hồ chung cấp điện cho cầu thang, thang máy và phòng giặt.",
        "id": "b2-03-q22",
        "qNum": 22,
        "type": "Detail",
        "evidenceId": "b2-03-r1p1"
      },
      {
        "stem": "Why did the landlord prefer the shared connection?",
        "options": [
          "Less work would be needed inside flats.",
          "It eliminated all repair costs.",
          "Tenants would pay no service charge.",
          "The stairs needed lighting all day."
        ],
        "answer": 0,
        "explainVi": "Kết nối chung có thể thi công chủ yếu từ bên ngoài.",
        "id": "b2-03-q23",
        "qNum": 23,
        "type": "Detail",
        "evidenceId": "b2-03-r1p2"
      },
      {
        "stem": "How might the total charge rise despite solar savings?",
        "options": [
          "The drawing could change.",
          "Fewer residents could attend meetings.",
          "Each flat could need a second meter.",
          "An unrelated repair might be costly."
        ],
        "answer": 3,
        "explainVi": "Phí chung còn có sửa chữa, ví dụ đại tu thang máy.",
        "id": "b2-03-q24",
        "qNum": 24,
        "type": "Inference",
        "evidenceId": "b2-03-r1p2"
      },
      {
        "stem": "Why was little solar output being used at midday?",
        "options": [
          "Panels were shaded at noon.",
          "The lift ran only on batteries.",
          "Demand for shared equipment was low then.",
          "Residents were washing too many clothes."
        ],
        "answer": 2,
        "explainVi": "Thang máy ít chạy, đèn tắt, người dân giặt sau bữa tối.",
        "id": "b2-03-q25",
        "qNum": 25,
        "type": "Cause",
        "evidenceId": "b2-03-r1p3"
      },
      {
        "stem": "What was Sara's objection to asking tenants to wash at noon?",
        "options": [
          "It used more detergent.",
          "It would damage the machines.",
          "It ignored residents' working schedules.",
          "It required booking all three machines."
        ],
        "answer": 2,
        "explainVi": "Nhiều người đi làm bên ngoài không thể đổi giờ làm.",
        "id": "b2-03-q26",
        "qNum": 26,
        "type": "Attitude",
        "evidenceId": "b2-03-r1p3"
      },
      {
        "stem": "Why was moving the caretaker's washing more feasible?",
        "options": [
          "He was already on site at lunchtime.",
          "He owned all three machines.",
          "He lived on the roof.",
          "He had fewer cloths in the evening."
        ],
        "answer": 0,
        "explainVi": "Người quản lý tòa nhà đã có mặt tại chỗ lúc trưa.",
        "id": "b2-03-q27",
        "qNum": 27,
        "type": "Detail",
        "evidenceId": "b2-03-r1p4"
      },
      {
        "stem": "What limit did the caretaker place on the new routine?",
        "options": [
          "It applied only on Sundays.",
          "Residents could not reserve a machine.",
          "The lift must be idle first.",
          "A full load must be ready."
        ],
        "answer": 3,
        "explainVi": "Ông sẽ đợi đủ mẻ giặt, không giặt đồ sạch chỉ vì có nắng.",
        "id": "b2-03-q28",
        "qNum": 28,
        "type": "Inference",
        "evidenceId": "b2-03-r1p4"
      },
      {
        "stem": "Why did Sara prefer the final estimate?",
        "options": [
          "It excluded every maintenance expense.",
          "Both sides used the same electricity prices.",
          "It predicted next year's weather.",
          "It measured each flat's energy use."
        ],
        "answer": 1,
        "explainVi": "So với cùng mức giá tránh nhiễu do giá giữa hai năm thay đổi.",
        "id": "b2-03-q29",
        "qNum": 29,
        "type": "Comparison",
        "evidenceId": "b2-03-r1p5"
      },
      {
        "stem": "Why did Sara still want the meter in the next drawing?",
        "options": [
          "To show how to reset it",
          "To identify which tenant used the most",
          "To clarify where the financial benefit arose",
          "To advertise a different installer"
        ],
        "answer": 2,
        "explainVi": "Vẽ đồng hồ giúp hiểu rõ điện cấp vào phần chung và khoản chi nào có thể giảm.",
        "id": "b2-03-q30",
        "qNum": 30,
        "type": "Purpose",
        "evidenceId": "b2-03-r1p5"
      }
    ]
  },
  {
    "title": "Keeping yesterday's timetable",
    "topicVi": "Lịch trình giao thông và thông tin công cộng",
    "wordCount": 537,
    "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"b2-03-r2p1\">On the last Friday of every month, a small printing firm used to deliver fresh bus timetables to the villages around Greyford. By Monday the sheets were pinned inside the shelters and stacked beside the till in the village shops. When the bus company launched a phone application, printing suddenly looked like an expensive habit. A manager proposed stopping the deliveries and putting a square code in each shelter instead. A passenger pointing a phone at the code would see the latest timetable, including changes made after the Friday print run. As a final test, the company tried the idea on one rural route for a month.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"b2-03-r2p2\">Within a week the company received three complaints from the same village. One was from a woman with an old phone, as the manager had expected. The other two were harder to predict. A shopkeeper used a new phone for his business, but his customers often asked him when the last bus left. Opening the application for each person took him away from the till. A teenager had a suitable phone and knew how to use it, but the shelter stood below a hill where the signal was poor. He could read messages on the road above and lose the connection before reaching the stop.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"b2-03-r2p3\">The company responded by allowing people to save a timetable on their phones. This helped the teenager on ordinary days. It did little for a visitor arriving in the village for the first time, who could hardly be expected to know in advance that a file should be saved. It also introduced an old problem in a new form. A saved timetable might continue to look perfectly clear after the service had changed. A passenger who had carefully prepared for the trip could be less aware of a change than somebody who arrived without any information and asked at the shop.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"b2-03-r2p4\">At a meeting in the village hall, the shopkeeper brought out a small sheet he had made himself. It listed just the first and last buses and the telephone number of the depot. He did not claim that this was enough for every passenger. It answered the questions people most often asked him, and it could be read while he served someone else. The company decided to print a sheet of its own, adding the dates for which the times applied. In the shelter the code stayed in place beside the printed times. A visitor could start with the paper and check for changes when a connection became available.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"b2-03-r2p5\">A month later the manager counted fewer openings of the application at that stop. In his original proposal this would have looked like a disappointing result. Now he had another piece of information: fewer people were missing the last bus and returning to the shop to ask for help. He could not be sure how many had read the sheet or spoken to the driver. Nor could he assume that a village with a strong signal would need exactly the same arrangement. He could say that the aim had been to help people catch a bus. The number of times they opened a particular screen was only one possible sign of progress towards that aim.</mark></p>",
    "questions": [
      {
        "stem": "What practical advantage did the code promise?",
        "options": [
          "Free bus tickets",
          "Faster journeys between villages",
          "Access to changes made after printing",
          "Better shelter from rain"
        ],
        "answer": 2,
        "explainVi": "Mã dẫn tới lịch mới nhất kể cả điều chỉnh sau đợt in thứ Sáu.",
        "id": "b2-03-q31",
        "qNum": 31,
        "type": "Detail",
        "evidenceId": "b2-03-r2p1"
      },
      {
        "stem": "What did “the deliveries” carry?",
        "options": [
          "New printed bus times",
          "Parcels for passengers",
          "Replacement telephones",
          "Shelter building materials"
        ],
        "answer": 0,
        "explainVi": "Công ty in định kỳ giao lịch giấy cho các làng.",
        "id": "b2-03-q32",
        "qNum": 32,
        "type": "Reference",
        "evidenceId": "b2-03-r2p1"
      },
      {
        "stem": "What distinguished the shopkeeper's difficulty from the old-phone complaint?",
        "options": [
          "He could not afford a device.",
          "His device worked but checking interrupted his work.",
          "He never received a signal anywhere.",
          "He needed different bus routes."
        ],
        "answer": 1,
        "explainVi": "Ông dùng điện thoại mới nhưng liên tục mở ứng dụng làm gián đoạn việc bán hàng.",
        "id": "b2-03-q33",
        "qNum": 33,
        "type": "Contrast",
        "evidenceId": "b2-03-r2p2"
      },
      {
        "stem": "Where did the teenager have a better connection?",
        "options": [
          "Inside the shelter",
          "Beside the till",
          "At the bus depot",
          "On the road above the stop"
        ],
        "answer": 3,
        "explainVi": "Trên đường cao hơn cậu còn đọc được tin, xuống trạm thì mất sóng.",
        "id": "b2-03-q34",
        "qNum": 34,
        "type": "Detail",
        "evidenceId": "b2-03-r2p2"
      },
      {
        "stem": "Who would benefit least from advice to save the file ahead of time?",
        "options": [
          "Someone visiting the village without prior local knowledge",
          "A teenager returning to the same stop",
          "A regular passenger with evening internet",
          "A worker planning repeated trips"
        ],
        "answer": 0,
        "explainVi": "Khách mới khó biết trước phải lưu tệp vì ở trạm yếu sóng.",
        "id": "b2-03-q35",
        "qNum": 35,
        "type": "Inference",
        "evidenceId": "b2-03-r2p3"
      },
      {
        "stem": "How could advance preparation hide a service change?",
        "options": [
          "It would prevent the bus from stopping.",
          "The depot might withhold its number.",
          "An outdated saved file might still look reliable.",
          "The application would erase all dates."
        ],
        "answer": 2,
        "explainVi": "Lịch đã lưu vẫn rõ ràng dù giờ xe thực tế đã thay đổi.",
        "id": "b2-03-q36",
        "qNum": 36,
        "type": "Cause",
        "evidenceId": "b2-03-r2p3"
      },
      {
        "stem": "Why did the shopkeeper choose a short list?",
        "options": [
          "To publish every stop",
          "To cover frequent questions without leaving the till",
          "To make the code unnecessary everywhere",
          "To advertise his printing business"
        ],
        "answer": 1,
        "explainVi": "Tờ ngắn trả lời điều khách hay hỏi và tự đọc được khi ông bán hàng.",
        "id": "b2-03-q37",
        "qNum": 37,
        "type": "Purpose",
        "evidenceId": "b2-03-r2p4"
      },
      {
        "stem": "What did the company add to its own printed sheet?",
        "options": [
          "The teenager's address",
          "The number of complaints",
          "A map of the road above",
          "The period when the times were valid"
        ],
        "answer": 3,
        "explainVi": "Công ty thêm ngày áp dụng của giờ xe.",
        "id": "b2-03-q38",
        "qNum": 38,
        "type": "Detail",
        "evidenceId": "b2-03-r2p4"
      },
      {
        "stem": "Which observation suggested improvement despite fewer app openings?",
        "options": [
          "Fewer stranded passengers came back to the shop.",
          "The depot received more calls.",
          "All villagers bought new phones.",
          "The company printed a longer sheet."
        ],
        "answer": 0,
        "explainVi": "Ít người lỡ chuyến cuối rồi quay lại cửa hàng hỏi giúp đỡ.",
        "id": "b2-03-q39",
        "qNum": 39,
        "type": "Evidence",
        "evidenceId": "b2-03-r2p5"
      },
      {
        "stem": "What did the manager ultimately use to judge the arrangement?",
        "options": [
          "Whether every stop used one format",
          "Whether passengers liked the screen colours",
          "Whether people could actually catch the bus",
          "Whether printed sheets cost less than phones"
        ],
        "answer": 2,
        "explainVi": "Mục đích là đón được xe, số lần mở ứng dụng chỉ là chỉ dấu gián tiếp.",
        "id": "b2-03-q40",
        "qNum": 40,
        "type": "Main idea",
        "evidenceId": "b2-03-r2p5"
      }
    ]
  }
]];
}
