/* ==========================================================================
   VSTEP C1 PRACTICE EXAMS (Part B: Đề C1-04 & Đề C1-05)
   Hoàn thiện trọn bộ 5 đề luyện tập chuẩn VSTEP Bậc 5 (C1: 8.5–10.0)
   ========================================================================== */

(function () {
  const MORE_C1 = [
    // =========================================================================
    // ĐỀ C1-04: Tuần Làm việc 4 Ngày, Kinh tế Tự chủ & Giá trị Bằng cấp Đại học
    // =========================================================================
    {
      id: 'c1-04',
      code: 'Đề C1-04',
      level: 'C1',
      targetBand: '8.5 – 10.0 (Bậc 5)',
      title: 'Tuần Làm việc 4 Ngày, Kinh tế Tự chủ & Bằng cấp vs Chứng chỉ Thực chiến',
      themeVi: 'Kinh tế Lao động & Quản trị Tương lai',
      syllabusNotesVi: [
        'Nghe hiểu C1: Xử lý thông báo sở hữu trí tuệ/nhân sự (Part 1), tranh luận rủi ro kinh tế việc làm tự do (Part 2) và bài giảng kinh tế học năng suất (Part 3).',
        'Đọc hiểu C1: Văn bản ~525 từ phân tích thực nghiệm Tuần làm việc 4 ngày (100-80-100 model) với câu hỏi phân biệt nhận định tinh tế & chèn câu [A][B][C][D].',
        'Viết & Nói C1: Thư đàm phán hợp tác nghiên cứu đa trung tâm + Luận Evaluative Opinion về Bằng cấp Đại học vs Chứng chỉ Kỹ năng; Nói Part 3 Mind-map Nghề nghiệp Linh hoạt.'
      ],
      listening: [
        {
          partLabel: 'Part 1 • Thông báo quản trị & pháp chế (Câu 1–3)',
          recordings: [
            {
              id: 'c104-l1',
              title: 'Announcement 1 — Chính sách Sở hữu Trí tuệ cho Đề án Đổi mới Nội bộ',
              lines: [
                {
                  speaker: 'Legal Counsel',
                  en: 'Engineers submitting software prototypes to our annual Innovation Incubator should review Section 4 of the revised Intellectual Property Charter. Code developed during paid office hours using proprietary company datasets remains corporate property; however, inventors now receive a twenty-five-percent licensing royalty share if their prototype is commercialized externally.',
                  vi: 'Các kỹ sư nộp sản phẩm mẫu phần mềm vào Vườn ươm Đổi mới hằng năm cần xem kỹ Mục 4 Quy chế Sở hữu Trí tuệ sửa đổi. Mã nguồn phát triển trong giờ hành chính hưởng lương sử dụng bộ dữ liệu độc quyền của công ty vẫn thuộc quyền sở hữu doanh nghiệp; tuy nhiên, tác giả sáng chế nay được chia 25% tiền bản quyền cấp phép nếu sản phẩm được thương mại hóa ra bên ngoài.'
                }
              ],
              questions: [
                {
                  qNum: 1,
                  stem: 'What new incentive does the revised Intellectual Property Charter grant employee inventors?',
                  options: [
                    'Full personal ownership of all code written during paid office hours',
                    'A twenty-five-percent share of licensing royalties if their prototype is commercialized externally',
                    'Six months of paid sabbatical leave for every submitted idea',
                    'Exemption from using proprietary company datasets'
                  ],
                  answer: 1,
                  explainVi: 'Tác giả được hưởng 25% tiền bản quyền cấp phép ("a twenty-five-percent licensing royalty share") khi sản phẩm thương mại hóa bên ngoài.'
                }
              ]
            },
            {
              id: 'c104-l2',
              title: 'Announcement 2 — Quỹ Đào tạo lại Kỹ năng Chuyển đổi Nghề',
              lines: [
                {
                  speaker: 'Director',
                  en: 'Mid-career professionals aged thirty to fifty applying for the Municipal Reskilling Voucher may now split their twenty-million-dong tuition credit across up to three accredited micro-credentials within eighteen months, rather than committing the full voucher to a single diploma program. Applications lacking an employer or career-counselor skills plan will be returned for revision.',
                  vi: 'Người đi làm trung niên từ 30–50 tuổi đăng ký Phiếu Đào tạo lại Kỹ năng của Thành phố nay có thể chia nhỏ hạn mức học phí 20 triệu đồng cho tối đa 3 chứng chỉ vi mô đạt chuẩn trong 18 tháng, thay vì phải dồn toàn bộ vào một văn bằng duy nhất. Hồ sơ thiếu kế hoạch kỹ năng từ doanh nghiệp hoặc cố vấn nghề nghiệp sẽ được trả lại để bổ sung.'
                }
              ],
              questions: [
                {
                  qNum: 2,
                  stem: 'What change has been introduced to the Municipal Reskilling Voucher?',
                  options: [
                    'Applicants may now distribute the credit across up to three accredited short credentials over 18 months',
                    'The maximum tuition allowance has been reduced by half',
                    'Only university students under twenty-five remain eligible',
                    'Career-counselor plans are no longer needed for approval'
                  ],
                  answer: 0,
                  explainVi: 'Được chia hạn mức 20 triệu cho tối đa 3 chứng chỉ vi mô đạt chuẩn trong 18 tháng thay vì dồn vào 1 chương trình duy nhất.'
                }
              ]
            },
            {
              id: 'c104-l3',
              title: 'Announcement 3 — Lịch Đánh giá Hiệu suất Nửa năm',
              lines: [
                {
                  speaker: 'HR Lead',
                  en: 'As part of our shift toward outcome-based appraisals, this June’s mid-year review replaces ranked bell-curve scoring with narrative peer and client impact portfolios. Team leads must complete calibration roundtables by June 18 before individual coaching conversations commence on June 24.',
                  vi: 'Trong lộ trình chuyển sang đánh giá dựa trên kết quả đầu ra, đợt đánh giá giữa năm tháng Sáu này thay thế thang xếp hạng phân phối chuông cứng nhắc bằng hồ sơ tác động thực tế kèm nhận xét đồng nghiệp và khách hàng. Trưởng nhóm phải hoàn tất phiên hiệu chuẩn chung trước 18/06 trước khi trao đổi định hướng cá nhân bắt đầu ngày 24/06.'
                }
              ],
              questions: [
                {
                  qNum: 3,
                  stem: 'When will individual coaching reviews begin?',
                  options: ['June 1', 'June 18', 'June 24', 'July 1'],
                  answer: 2,
                  explainVi: '18/06 là hạn hiệu chuẩn của trưởng nhóm; buổi trao đổi cá nhân bắt đầu vào ngày 24/06 ("commence on June 24").'
                }
              ]
            }
          ]
        },
        {
          partLabel: 'Part 2 • Hội thoại phân tích Kinh tế (Câu 4–7)',
          recordings: [
            {
              id: 'c104-l4',
              title: 'Conversation — Mặt trái ẩn giấu của Kinh tế Việc làm Tự do (Gig Economy)',
              lines: [
                {
                  speaker: 'Man',
                  en: 'Ha, I’ve been interviewing independent UX designers and ride-hailing drivers for our policy brief on the gig economy. Most young freelancers initially rave about setting their own hours and escaping rigid office politics.',
                  vi: 'Hà ơi, mình vừa phỏng vấn các nhà thiết kế UX tự do và tài xế công nghệ cho báo cáo chính sách về kinh tế việc làm tự do. Hầu hết freelancer trẻ ban đầu đều ca ngợi việc tự chủ giờ giấc và thoát khỏi thị phi văn phòng cứng nhắc.'
                },
                {
                  speaker: 'Woman',
                  en: 'That autonomy is real—especially for top-tier specialists who command high project rates. Did you ask them what happens during a two-month client drought or an unexpected hospitalization, though?',
                  vi: 'Sự tự chủ đó là có thật—đặc biệt với nhóm chuyên gia top đầu có mức thù lao dự án cao. Nhưng cậu có hỏi họ điều gì xảy ra khi 2 tháng liền vắng khách hàng hoặc chẳng may phải nhập viện đột xuất không?'
                },
                {
                  speaker: 'Man',
                  en: 'That’s where the tone flipped completely! Nearly seventy percent carried zero voluntary social insurance or paid sick-leave reserves. Worse, delivery couriers pointed out that their supposed "flexibility" is largely an illusion because platform algorithms downgrade dispatch priority if they decline peak-hour shifts.',
                  vi: 'Đó chính là lúc câu chuyện đảo chiều hoàn toàn! Gần 70% không có bảo hiểm xã hội tự nguyện hay quỹ nghỉ ốm hưởng lương. Tệ hơn, các tài xế giao hàng chỉ ra "sự linh hoạt" thực chất mang tính ảo giác vì thuật toán nền tảng sẽ hạ điểm ưu tiên nhận đơn nếu họ từ chối ca giờ cao điểm.'
                },
                {
                  speaker: 'Woman',
                  en: 'Exactly—platforms shift business volatility downward onto individual contractors. In our policy recommendations, let’s champion "portable benefits": attaching a tiny pro-rated social-insurance contribution automatically to every completed platform invoice so workers preserve flexibility without forfeiting long-term security.',
                  vi: 'Chính xác—nền tảng đẩy rủi ro biến động kinh doanh xuống vai từng cá nhân nhận việc. Trong kiến nghị chính sách, hãy đề xuất cơ chế "phúc lợi di động" (portable benefits): tự động trích một tỷ lệ nhỏ đóng góp an sinh theo từng hóa đơn hoàn thành để người lao động giữ được sự linh hoạt mà không mất lưới an toàn dài hạn.'
                }
              ],
              questions: [
                {
                  qNum: 4,
                  stem: 'What vulnerability did nearly 70 percent of interviewed gig workers share?',
                  options: [
                    'Lack of reliable high-speed home internet',
                    'Absence of voluntary social insurance or paid medical-leave protection',
                    'Inability to find short-term design software',
                    'Refusal to work during weekday mornings'
                  ],
                  answer: 1,
                  explainVi: 'Gần 70% không tham gia bảo hiểm xã hội tự nguyện và không có quỹ dự phòng nghỉ ốm.'
                },
                {
                  qNum: 5,
                  stem: 'Why do delivery couriers call platform "flexibility" an illusion?',
                  options: [
                    'Apps lock couriers out of working more than two hours daily',
                    'Refusing peak-hour shifts causes algorithms to penalize their future order priority',
                    'Couriers must wear formal business suits while riding',
                    'Customers personally choose each driver’s working hours'
                  ],
                  answer: 1,
                  explainVi: 'Thuật toán nền tảng hạ thứ hạng ưu tiên phân bổ đơn nếu tài xế từ chối ca giờ cao điểm.'
                },
                {
                  qNum: 6,
                  stem: 'How does the proposed "portable benefits" system work?',
                  options: [
                    'Banning independent freelancing across technology platforms',
                    'Attaching a small proportional social-security contribution automatically to every completed task invoice',
                    'Forcing freelance designers to work exclusively for one employer',
                    'Replacing digital apps with municipal employment offices'
                  ],
                  answer: 1,
                  explainVi: 'Tự động cộng một khoản đóng góp an sinh tỷ lệ nhỏ gắn trực tiếp theo từng hóa đơn/chuyến việc hoàn thành.'
                },
                {
                  qNum: 7,
                  stem: 'What goal does Ha aim to achieve with "portable benefits"?',
                  options: [
                    'Preserving work flexibility while restoring a reliable social safety net',
                    'Eliminating all digital ride-hailing companies',
                    'Lowering hourly wages for senior UX specialists',
                    'Increasing corporate tax exemptions for foreign platforms'
                  ],
                  answer: 0,
                  explainVi: 'Giữ nguyên lợi thế linh hoạt của công việc tự do mà không đánh mất an sinh dài hạn.'
                }
              ]
            }
          ]
        },
        {
          partLabel: 'Part 3 • Bài giảng Kinh tế học Năng suất C1 (Câu 8–12)',
          recordings: [
            {
              id: 'c104-l5',
              title: 'Lecture — Định luật Parkinson & Nghịch lý Giờ làm dài trong Kinh tế Tri thức',
              lines: [
                {
                  speaker: 'Professor',
                  en: 'In nineteenth-century textile mills, output tracked labor hours almost linearly: running a loom for ten hours produced roughly twenty-five percent more cloth than running it for eight. Yet applying that factory arithmetic to twenty-first-century knowledge work collides with two well-documented economic realities: diminishing cognitive returns and Parkinson’s Law.',
                  vi: 'Trong các xưởng dệt thế kỷ 19, sản lượng tỷ lệ gần như tuyến tính với số giờ lao động: chạy máy dệt 10 tiếng tạo ra nhiều vải hơn 8 tiếng khoảng 25%. Thế nhưng áp dụng phép tính nhà máy đó vào lao động tri thức thế kỷ 21 lại đụng phải hai quy luật kinh tế rõ rệt: hiệu suất nhận thức giảm dần và Định luật Parkinson.'
                },
                {
                  speaker: 'Professor',
                  en: 'Historical productivity analyses by Stanford economist John Pencavel demonstrated that after roughly forty-eight hours per week, hourly output plunges so steeply that a sixty-hour week generates scarcely more net value than a fifty-hour week—while error rates, rework, and sick leave climb dramatically. Meanwhile, Cyril Parkinson famously observed that "work expands so as to fill the time available for its completion": when calendars stretch across forty loosely structured hours, organizations unconsciously inflate them with recurring status meetings and performative email threads.',
                  vi: 'Phân tích năng suất lịch sử của nhà kinh tế học John Pencavel (ĐH Stanford) chứng minh sau khoảng 48 giờ/tuần, năng suất mỗi giờ lao dốc mạnh tới mức tuần làm 60 giờ tạo ra giá trị ròng hầu như không cao hơn tuần 50 giờ—trong khi tỷ lệ sai sót, làm lại và nghỉ ốm tăng vọt. Cùng lúc, Cyril Parkinson từng nhận định nổi tiếng: "công việc sẽ tự phình ra để lấp đầy quỹ thời gian sẵn có": khi lịch làm trải dài 40 giờ thiếu chặt chẽ, tổ chức vô thức lấp đầy nó bằng các cuộc họp báo cáo tiến độ lặp lại và chuỗi email hình thức.'
                },
                {
                  speaker: 'Professor',
                  en: 'Understanding these two dynamics clarifies why high-performing Nordic economies achieve higher GDP per hour worked than nations logging far longer annual hours. Sustainable competitiveness hinges not on squeezing exhausted workers into late evenings, but on stripping away low-value administrative friction and safeguarding uninterrupted deep-work blocks.',
                  vi: 'Hiểu hai động lực này lý giải vì sao các nền kinh tế Bắc Âu đạt GDP trên mỗi giờ lao động cao hơn nhiều quốc gia có tổng số giờ làm hằng năm dài hơn. Năng lực cạnh tranh bền vững không nằm ở việc vắt kiệt nhân viên vào buổi tối muộn, mà ở việc cắt bỏ rườm rà hành chính giá trị thấp và bảo vệ các khung giờ làm việc sâu không bị ngắt quãng.'
                }
              ],
              questions: [
                {
                  qNum: 8,
                  stem: 'Why does nineteenth-century factory output logic fail in modern knowledge professions?',
                  options: [
                    'Knowledge workers refuse to use computer spreadsheets',
                    'Mental sharpness declines sharply past threshold hours, breaking any linear link between time spent and value created',
                    'Modern offices operate exclusively during nighttime shifts',
                    'Textile looms required higher creativity than software design'
                  ],
                  answer: 1,
                  explainVi: 'Khác với máy dệt tăng tuyến tính theo giờ, năng lực nhận thức suy giảm mạnh sau ngưỡng mệt mỏi, phá vỡ tỷ lệ thuận giữa số giờ ngồi bàn và giá trị ròng.'
                },
                {
                  qNum: 9,
                  stem: 'According to John Pencavel’s research, what happens when employees work 60 hours instead of 50 hours per week?',
                  options: [
                    'Net valuable output barely rises while errors and rework escalate',
                    'Creativity improves by twenty-five percent',
                    'Annual employee sick leave drops to zero',
                    'Hourly productivity doubles on Fridays'
                  ],
                  answer: 0,
                  explainVi: 'Tuần 60 giờ gần như không tạo thêm giá trị ròng so với 50 giờ, nhưng lỗi sai, sửa lại và nghỉ ốm tăng vọt.'
                },
                {
                  qNum: 10,
                  stem: 'What workplace behavior illustrates Parkinson’s Law in the lecture?',
                  options: [
                    'Automating routine payroll calculations with software',
                    'Filling loosely structured workweeks with redundant status meetings and performative emails',
                    'Granting two weeks of paid annual holiday',
                    'Cutting meeting durations from sixty minutes to fifteen'
                  ],
                  answer: 1,
                  explainVi: 'Lấp đầy quỹ thời gian làm việc rộng rãi bằng họp cập nhật lặp lại và chuỗi email hình thức.'
                },
                {
                  qNum: 11,
                  stem: 'Why does the professor cite high-performing Nordic economies?',
                  options: [
                    'To prove that shorter annual work hours can coexist with superior output per hour',
                    'To show that colder climates prevent office fatigue',
                    'To argue that textile manufacturing dominates Northern Europe',
                    'To criticize Nordic countries for prohibiting remote work'
                  ],
                  answer: 0,
                  explainVi: 'Chứng minh rằng tổng giờ làm thấp hơn hoàn toàn có thể đi cùng GDP/giờ lao động vượt trội.'
                },
                {
                  qNum: 12,
                  stem: 'According to the conclusion, what truly drives sustainable knowledge-sector competitiveness?',
                  options: [
                    'Extending weekday shifts past 9:00 p.m.',
                    'Eliminating low-value administrative friction and protecting focused deep-work time',
                    'Holding daily two-hour department check-ins',
                    'Paying bonuses solely based on earliest morning arrival'
                  ],
                  answer: 1,
                  explainVi: '"stripping away low-value administrative friction and safeguarding uninterrupted deep-work blocks."'
                }
              ]
            }
          ]
        }
      ],
      reading: {
        title: 'The Four-Day Workweek: Genuine Productivity Breakthrough or Sectoral Mirage?',
        topicVi: 'Kinh tế học Lao động & Tái thiết Tổ chức',
        wordCount: 530,
        passageHtml: `
          <p><span class="para-tag">[1]</span> A century ago, when industrialist Henry Ford compressed factory schedules from six days to five without cutting daily pay, rivals predicted imminent bankruptcy. Instead, rested assembly workers made fewer costly defects, and the forty-hour week became global orthodoxy. <mark class="ev-mark" data-ev="c104r1">Now, large-scale trials across Britain, Portugal, and South Africa are testing whether a similar leap—the "100-80-100" four-day workweek, offering 100 percent pay for 80 percent hours in exchange for maintaining 100 percent output—represents the next logical evolution of work.</mark></p>

          <p><span class="para-tag">[2]</span> Preliminary outcomes from the landmark 2022–2023 UK pilot, spanning sixty-one diverse firms and nearly three thousand employees, surprised even cautious labor economists. <mark class="ev-mark" data-ev="c104r2">Ninety-two percent of participating companies elected to continue the four-day schedule after the six-month trial concluded, reporting steady or rising revenue alongside a fifty-seven-percent plunge in voluntary staff resignations and steep declines in burnout scores.</mark> <mark class="ev-mark" data-ev="c104r3">Crucially, successful firms did not squeeze forty exhausting hours into four ten-hour marathons; rather, they redesigned operations ruthlessly—canceling standing meetings lacking decision agendas, batching email checks into two daily windows, and delegating routine approvals downward.</mark></p>

          <p><span class="para-tag">[3]</span> Yet extrapolating from voluntary pilot results to entire national economies demands rigorous skepticism. <span class="ins-marker">[A]</span> <mark class="ev-mark" data-ev="c104r4">First, self-selection bias looms large: organizations bold enough to volunteer for a four-day experiment already tended to be agile marketing agencies, software consultancies, and progressive nonprofits possessing ample operational slack to trim.</mark> <span class="ins-marker">[B]</span> <mark class="ev-mark" data-ev="c104r5">Second, "coverage-constrained" frontline sectors—hospital emergency wards, primary schools, public bus fleets, and retail pharmacies—cannot simply compress five days of human presence into four through sharper software workflows.</mark> <span class="ins-marker">[C]</span> Delivering an uninterrupted four-day week for nurses or teachers without sacrificing patient safety or classroom hours requires hiring roughly twenty percent more staff—a fiscal hurdle many public budgets struggle to absorb. <span class="ins-marker">[D]</span></p>

          <p><span class="para-tag">[4]</span> Labor researchers also caution against a subtler internal hazard dubbed "work intensification." <mark class="ev-mark" data-ev="c104r6">In a minority of trial companies where executives announced a four-day week without pruning bloated client targets or legacy bureaucracy, employees experienced heightened weekday anxiety—skipping lunches and racing through frantic deadlines just to safeguard their Friday off.</mark> Over multiple years, hyper-compressed four-day sprints can quietly erode the very psychological <mark class="ev-mark" data-ev="c104r7">restoration</mark> the policy sought to deliver.</p>

          <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="c104r8">These caveats do not invalidate shorter workweeks; rather, <mark class="ev-mark" data-ev="c104r9">they</mark> expose why blanket legislation rarely outperforms tailored organizational redesign.</mark> <mark class="ev-mark" data-ev="c104r10">Knowledge firms can unlock genuine four-day gains by purging performative busywork, while hospitals and schools may achieve comparable well-being through staggered nine-day fortnights, protected staffing ratios, and predictable shift rosters—proving that the future of humane productivity lies in redesigning how work works, not merely counting days on a wall calendar.</mark></p>
        `,
        questions: [
          {
            id: 'c104r1', qNum: 1, type: 'Detail',
            stem: 'What does the "100-80-100" workweek model in paragraph 1 entail?',
            options: [
              'Cutting employee salaries by twenty percent to fund an extra day off',
              'Paying full wages for eighty percent of standard hours while sustaining full productivity',
              'Working eighty hours across four days every two weeks',
              'Guaranteeing 100 percent remote work for 80 percent of factory staff'
            ],
            answer: 1, evidenceId: 'c104r1',
            explainVi: '100% lương — 80% thời lượng giờ làm — giữ vững 100% sản lượng đầu ra.'
          },
          {
            id: 'c104r2', qNum: 2, type: 'Detail',
            stem: 'Which business outcome stood out in the UK six-month trial (paragraph 2)?',
            options: [
              'Over half of participating firms abandoned the schedule after month three',
              'Voluntary employee turnover dropped by 57 percent while revenues stayed stable or grew',
              'Companies doubled the number of weekly standing meetings',
              'Average employee salaries fell across sixty-one participating firms'
            ],
            answer: 1, evidenceId: 'c104r2',
            explainVi: '92% doanh nghiệp tiếp tục duy trì mô hình; tỷ lệ tự nguyện nghỉ việc giảm 57% trong khi doanh thu giữ ổn định hoặc tăng.'
          },
          {
            id: 'c104r3', qNum: 3, type: 'Detail',
            stem: 'How did successful UK trial companies maintain output within four days?',
            options: [
              'By forcing staff to work ten exhausting hours daily without lunch breaks',
              'By eliminating agenda-less meetings, batching emails, and decentralizing routine approvals',
              'By outsourcing twenty percent of customer calls overseas',
              'By banning staff from taking annual summer vacations'
            ],
            answer: 1, evidenceId: 'c104r3',
            explainVi: 'Họ KHÔNG ép làm 10 tiếng/ngày mà tái thiết vận hành quyết liệt: bỏ họp vô bổ, gom khung giờ kiểm email và phân quyền phê duyệt.'
          },
          {
            id: 'c104r4', qNum: 4, type: 'Detail',
            stem: 'What methodological flaw ("self-selection bias") complicates generalizing the UK pilot results?',
            options: [
              'Only giant automotive factories participated in the trial',
              'Volunteer companies were disproportionately flexible knowledge firms that already had inefficient slack to trim',
              'Participating employees hid negative survey feedback from researchers',
              'The trial lasted only two weeks during winter holidays'
            ],
            answer: 1, evidenceId: 'c104r4',
            explainVi: 'Các công ty tình nguyện tham gia chủ yếu là agency, công ty phần mềm vốn đã linh hoạt và còn dư địa cắt bớt rườm rà.'
          },
          {
            id: 'c104r5', qNum: 5, type: 'Insertion',
            stem: 'In which position — [A], [B], [C], or [D] — in paragraph 3 would the following sentence best fit?\n"Efficiency gains achievable in a software studio do not translate effortlessly to institutions requiring continuous physical staffing."',
            options: ['[A]', '[B]', '[C]', '[D]'],
            answer: 1, evidenceId: 'c104r5',
            explainVi: 'Trước [B] nói về đặc thù các công ty phần mềm/agency; câu chèn tạo nhịp chuyển so sánh sang các tổ chức đòi hỏi nhân sự trực liên tục, mở thẳng vào câu ngay sau [B] ("Second, coverage-constrained frontline sectors—hospital emergency wards, primary schools...").'
          },
          {
            id: 'c104r6', qNum: 6, type: 'Detail',
            stem: 'Under what condition did "work intensification" harm employees in paragraph 4?',
            options: [
              'When managers trimmed client targets by twenty percent',
              'When leadership shortened the week without reducing excessive workloads or legacy bureaucracy',
              'When companies hired twenty percent additional nurses and teachers',
              'When employees took quiet Friday afternoons off'
            ],
            answer: 1, evidenceId: 'c104r6',
            explainVi: 'Khi lãnh đạo tuyên bố làm 4 ngày nhưng không cắt giảm chỉ tiêu quá tải hay thủ tục rườm rà, nhân viên phải nhịn ăn trưa chạy đua căng thẳng.'
          },
          {
            id: 'c104r7', qNum: 7, type: 'Vocab',
            stem: 'The word "restoration" in paragraph 4 is closest in meaning to ______.',
            options: ['recovery and renewal', 'commercial expansion', 'financial penalty', 'technological obsolescence'],
            answer: 0, evidenceId: 'c104r7',
            explainVi: '"Psychological restoration" = sự phục hồi và tái tạo năng lượng tâm lý ("recovery and renewal").'
          },
          {
            id: 'c104r8', qNum: 8, type: 'Reference',
            stem: 'The word "they" in paragraph 5 ("rather, they expose why...") refers to ______.',
            options: ['shorter workweeks', 'these caveats', 'knowledge firms', 'hospitals and schools'],
            answer: 1, evidenceId: 'c104r9',
            explainVi: '"These caveats do not invalidate shorter workweeks; rather, they expose..." — "they" quy chiếu về "these caveats" (những lưu ý/giới hạn đã phân tích).'
          },
          {
            id: 'c104r9', qNum: 9, type: 'Inference',
            stem: 'What does the author imply about passing a single nationwide law imposing an identical four-day week on every industry?',
            options: [
              'It is less effective than adapting schedule reforms to each sector’s operational realities',
              'It would immediately cut hospital budgets by twenty percent',
              'It is the only way to replicate Henry Ford’s historic success',
              'It would eliminate work intensification across all nonprofits'
            ],
            answer: 0, evidenceId: 'c104r8',
            explainVi: '"blanket legislation rarely outperforms tailored organizational redesign" — áp dụng đồng loạt một luật cứng kém hiệu quả hơn thiết kế phù hợp từng ngành.'
          },
          {
            id: 'c104r10', qNum: 10, type: 'Main Idea',
            stem: 'Which summary best reflects the author’s balanced conclusion in paragraph 5?',
            options: [
              'The four-day week is purely a short-lived marketing fad destined to fail',
              'Humane productivity depends on eliminating wasteful workflows and tailoring flexible schedules to sectoral needs',
              'Only software engineers deserve shorter workweeks',
              'Henry Ford’s five-day schedule should remain untouched forever'
            ],
            answer: 1, evidenceId: 'c104r10',
            explainVi: 'Cốt lõi năng suất nhân văn nằm ở tái thiết quy trình (cắt việc hình thức ở khối tri thức; lịch 9 ngày/2 tuần & định biên an toàn ở y tế/giáo dục).'
          }
        ]
      },
      writing: {
        task1: {
          register: 'Thư đàm phán học thuật/chuyên môn C1 (Formal Negotiation Email • ≥150 từ • 1/3 điểm)',
          title: 'Đàm phán điều khoản chia sẻ dữ liệu & bản quyền cho Dự án Nghiên cứu Đa trung tâm',
          promptEn: `Your hospital research unit has received a draft Memorandum of Understanding (MoU) from MedNova Biotech in Singapore to collaborate on a two-year clinical outcomes study. While your leadership welcomes the partnership, two clauses need revision: Clause 5 transfers exclusive data ownership to the corporate sponsor, and Clause 8 restricts your clinicians from publishing findings for twenty-four months.

Write a formal email to Dr. Marcus Lim, Vice-President of Research at MedNova Biotech. In your email, you should:
• express enthusiasm for the joint clinical study and acknowledge MedNova’s technical contribution;
• explain clearly why Clauses 5 and 8 conflict with public-hospital ethics and academic freedom;
• propose balanced wording (joint anonymized data stewardship and a ninety-day pre-publication review window) and suggest a video call next week.`,
          outlineVi: [
            'Mở thư: Khẳng định Ban lãnh đạo bệnh viện rất trân trọng triển vọng hợp tác nghiên cứu lâm sàng 2 năm cùng MedNova Biotech.',
            'Thân thư 1: Nêu rõ hai vướng mắc pháp lý & y đức trong bản dự thảo (Điều 5 giao độc quyền dữ liệu cho nhà tài trợ đi ngược quy định bảo mật bệnh nhân công lập; Điều 8 trì hoãn công bố 24 tháng cản trở nghĩa vụ khoa học công khai).',
            'Thân thư 2: Đề xuất giải pháp dung hòa cùng có lợi (đồng quản trị dữ liệu đã ẩn danh hóa + khung rà soát bảo hộ sở hữu trí tuệ 90 ngày trước khi gửi tạp chí thay vì cấm 24 tháng) và đề nghị họp trực tuyến chốt văn bản tuần tới.',
            'Kết thư: Trân trọng thiện chí hợp tác + Yours sincerely.'
          ],
          phrases: [
            'Thank you for sharing the draft Memorandum of Understanding for our prospective joint clinical study.',
            'While our leadership enthusiastically welcomes MedNova’s analytical expertise, two clauses require refinement to align with public-hospital governance.',
            'Specifically, granting exclusive raw-data ownership under Clause 5 conflicts with...',
            'To safeguard both proprietary innovation and transparent clinical science, we respectfully propose...',
            'Would you be available for a thirty-minute video call next Tuesday to finalize the revised text?'
          ],
          modelEn: `Dear Dr. Lim,

Thank you for forwarding the draft Memorandum of Understanding for our prospective two-year clinical outcomes collaboration. Our hospital leadership warmly welcomes the partnership and deeply values the biostatistical infrastructure MedNova Biotech brings to the study.

Following review by our Ethics and Legal Committee, however, two provisions require adjustment before signature. First, Clause 5 currently assigns exclusive ownership of primary patient records to MedNova, which conflicts with national public-hospital data-protection statutes. Second, the twenty-four-month publication embargo under Clause 8 is incompatible with academic transparency, particularly should the trial uncover timely clinical safety insights.

To protect MedNova’s legitimate commercial patents while upholding public-interest science, we propose two balanced revisions: establishing joint stewardship over strictly anonymized datasets retained on encrypted hospital servers, and replacing the two-year embargo with a standard ninety-day pre-publication review window for intellectual-property clearance.

I have attached our redlined draft for your counsel’s review. Would you and your legal team be available for a brief video call next Tuesday at 2:00 p.m. (Hanoi time) to finalize the wording?

Yours sincerely,
Dr. Pham Quoc Bao
Head of Clinical Research Unit`,
          rubricVi: 'Đạt chuẩn C1 xuất sắc (9.5): Ngôn ngữ thương thảo ngoại giao sắc bén nhưng mềm mỏng, lập luận cân bằng lợi ích hai bên ("protect MedNova’s legitimate commercial patents while upholding public-interest science"), ~205 từ.'
        },
        task2: {
          essayType: 'Nghị luận Đánh giá C1 (Evaluative Opinion Essay • ≥280 từ • 2/3 điểm)',
          title: 'Bằng cấp Đại học Truyền thống có đang giảm giá trị trước Chứng chỉ Kỹ năng Thực chiến?',
          promptEn: `As major technology and service firms increasingly drop university degree requirements in favor of skills-based tests and short industry certifications, some commentators predict that traditional four-year university degrees will soon lose most of their economic value.

To what extent do you agree or disagree with this prediction? Write at least 250 words.`,
          outlineVi: [
            'Mở bài: Ghi nhận làn sóng tuyển dụng theo kỹ năng (skills-first hiring) và chứng chỉ ngắn hạn bùng nổ + Khẳng định quan điểm phân tầng: Không đồng tình rằng đại học sẽ mất giá trị cốt lõi, nhưng đồng ý rằng đại học chỉ giữ được vị thế nếu ngừng bán "tấm bằng danh nghĩa" và tập trung vào năng lực tư duy sâu mà khóa ngắn hạn không thể thay thế.',
            'Thân bài 1 — Công nhận đúng vai trò của chứng chỉ thực chiến (Concession): Trong các mảng kỹ thuật thay đổi nhanh (điện toán đám mây, phân tích dữ liệu, tiếp thị số), chứng chỉ ngắn hạn cập nhật hơn, tiết kiệm chi phí và mở cửa cơ hội công bằng cho người tự học.',
            'Thân bài 2 — Chứng minh vì sao đại học 4 năm chất lượng cao vẫn giữ giá trị không thể thay thế: Chứng chỉ dạy "cách vận hành công cụ hôm nay" (công cụ sớm lỗi thời sau 3 năm), còn giáo dục đại học thực thụ rèn năng lực tư duy liên ngành, phương pháp luận khoa học, đạo đức nghề nghiệp và mạng lưới cố vấn nghiên cứu (đặc biệt sống còn với y khoa, kỹ thuật lõi, pháp lý và lãnh đạo chiến lược).',
            'Kết bài: Tương lai không phải là sự xóa sổ đại học mà là hệ sinh thái lai — nền tảng đại học vững chắc đi kèm các chứng chỉ vi mô cập nhật suốt đời.'
          ],
          phrases: [
            'The rise of skills-first recruitment and industry micro-credentials has prompted bold forecasts that...',
            'While short certifications undeniably challenge complacent degree programs, I disagree that traditional university education is heading toward obsolescence.',
            'Admittedly, modular certifications excel where technical stacks evolve faster than university syllabi.',
            'Yet equating narrow software proficiency with holistic intellectual formation confuses immediate employability with career longevity.',
            'Ultimately, the labor market is moving not from degrees to certificates, but toward a complementary ecosystem pairing...'
          ],
          modelEn: `The proliferation of skills-first hiring initiatives and agile industry micro-credentials has prompted frequent forecasts that traditional four-year university degrees are entering irreversible economic decline. While short vocational certifications rightly challenge complacent academic programs, I strongly disagree that university education will lose its core value; rather, the two pathways serve fundamentally different stages of intellectual and professional growth.

Admittedly, the surging appeal of targeted industry certificates rests on genuine labor-market merits. In fast-moving applied domains such as cloud administration, digital marketing, or user-interface design, four-year curricula often lag behind commercial toolchains. Accredited six-month bootcamps allow motivated learners from modest financial backgrounds to demonstrate tangible portfolio competence quickly without accumulating years of tuition debt—breaking down unfair credential barriers that once excluded talented self-taught practitioners.

Nevertheless, predicting the demise of higher education conflates short-term technical proficiency with enduring analytical capacity. Specific software frameworks routinely become obsolete within half a decade; what sustains a forty-year career across successive technological disruptions is conceptual synthesis, statistical skepticism, ethical reasoning, and the ability to interrogate unfamiliar problems across disciplines. Intensive university seminars, laboratory mentorship, and sustained thesis research cultivate precisely these transferable intellectual habits—qualities indispensable not only in high-stakes professions such as medicine, civil engineering, and law, but also in senior organizational leadership. Indeed, empirical wage studies continue to show that while certificate holders enjoy brisk early earnings, university graduates pull substantially ahead in mid-career adaptability and leadership mobility.

Ultimately, framing four-year degrees and industry micro-credentials as rival substitutes creates a false dichotomy. Rather than rendering universities obsolete, skills-based hiring is compelling higher education to sharpen its rigor—paving the way for a resilient hybrid model where foundational university inquiry is continually refreshed by modular lifelong certifications.`,
          rubricVi: 'Đạt chuẩn C1 xuất sắc (9.5): Tư duy phản biện kinh tế lao động sắc sảo, đối lập thuyết phục giữa "short-term technical proficiency" và "enduring analytical capacity", ~315 từ.'
        }
      },
      speaking: {
        part1: [
          {
            topicEn: 'Let’s talk about career autonomy and ambition.',
            questions: [
              { q: 'Would you prefer a four-day workweek with intense days or a relaxed five-day schedule?', sample: 'Provided workloads were genuinely streamlined rather than crammed, a four-day schedule would appeal immensely—an extra weekday morning opens priceless space for deep study, health checkups, and family errands.' },
              { q: 'How important is having a clear mentor early in one’s career?', sample: 'Invaluable. Textbooks teach technical rules, whereas a candid mentor illuminates unspoken professional judgment—how to navigate tough negotiations and learn gracefully from early missteps.' },
              { q: 'Do you think changing career fields in one’s thirties or forties should be encouraged?', sample: 'Wholeheartedly yes. With careers stretching past forty years, pivoting midlife brings fresh cross-disciplinary insights and prevents decades of quiet disengagement.' }
            ]
          },
          {
            topicEn: 'Now, let’s talk about qualifications and learning.',
            questions: [
              { q: 'Are short online professional certificates respected by employers in your field?', sample: 'Reputable, exam-proctored credentials carry solid credibility when backed by a tangible project portfolio, though employers remain skeptical of passive completion badges anyone can click through.' },
              { q: 'What single university course you took proved most useful in real life?', sample: 'Research methodology and statistics—it trained me to read data critically, spot flawed sample designs, and build structured, evidence-based arguments in every workplace report.' },
              { q: 'If you had a paid six-month sabbatical, what skill or subject would you immerse yourself in?', sample: 'I would combine advanced academic writing with applied health economics to understand how public budgets can deliver better preventative care to rural provinces.' }
            ]
          }
        ],
        part2: {
          situationEn: 'A regional technology and healthcare institute is struggling to retain experienced mid-career specialists who are leaving for higher-paying overseas firms. Leadership is choosing one retention strategy:',
          options: [
            { label: 'Option A', text: 'Combining transparent merit-based pay bands with protected weekly research time and flexible hybrid autonomy' },
            { label: 'Option B', text: 'Requiring all specialists to sign strict five-year financial penalty contracts if they resign early' },
            { label: 'Option C', text: 'Renovating the headquarters lounge with luxury espresso bars and game tables while keeping policies unchanged' }
          ],
          frameworkVi: [
            'Chọn Option A (Kết hợp khung đãi ngộ minh bạch theo năng lực với thời gian nghiên cứu chuyên môn được bảo vệ và quyền tự chủ làm việc kết hợp).',
            '2 ưu điểm C1: (1) Đánh trúng 3 động lực nội tại lớn nhất của chuyên gia giàu kinh nghiệm: công bằng đãi ngộ, cơ hội phát triển đỉnh cao chuyên môn và sự tôn trọng quyền tự chủ; (2) Tạo sức hút bền vững giúp thu hút cả nhân tài mới.',
            'Phản biện B & C: Hợp đồng phạt tài chính 5 năm tạo tâm lý bị giam cầm, làm thui chột động lực sáng tạo và khiến ứng viên giỏi tránh xa; nâng cấp quầy cà phê/phòng game chỉ là phúc lợi trang trí bề nổi không chữa được gốc rễ chảy máu chất xám.'
          ],
          modelSpeech: `When retaining seasoned mid-career specialists who hold attractive overseas offers, Option A—pairing transparent merit-based compensation with protected research time and hybrid autonomy—is unmistakably the only sustainable strategy.

Experienced experts rarely depart solely over minor salary differentials; they leave when stagnation, arbitrary promotion criteria, and bureaucratic micromanagement choke their professional growth. Guaranteeing fair pay transparency alongside dedicated weekly hours for independent research and flexible hybrid scheduling respects both their intellect and personal lives—cultivating genuine institutional loyalty.

By comparison, the other two measures risk backfiring sharply. Binding professionals to five-year financial penalty clauses breeds resentment and quiet disengagement while deterring top future applicants from signing on in the first place. Meanwhile, installing luxury espresso bars and game tables merely palliates surface aesthetics while leaving underlying career frustration untouched.

Ultimately, treating specialists as trusted partners through fair pay, intellectual space, and autonomy is the surest way to keep top talent thriving at home.`
        },
        part3: {
          centralTopic: 'The shift from lifelong single-employer careers to flexible portfolios brings mixed effects',
          nodes: {
            top: 'Expands personal autonomy & variety',
            left: 'Encourages continuous skill agility',
            right: 'Weakens pension & medical security',
            ownIdea: '[Your own idea] → Erodes deep long-term institutional mentorship'
          },
          modelSpeech: `The twentieth-century norm of joining one organization at twenty-two and retiring with a gold watch at sixty has largely given way to fluid, multi-employer and freelance career portfolios—a shift bringing both liberating opportunities and sobering trade-offs.

On the empowering side, career mobility grants professionals unprecedented autonomy to align projects with evolving family stages and intellectual curiosity rather than enduring decades of mismatched hierarchy. Navigating varied teams and industries also sharpens adaptability, compelling individuals to keep learning continuously. On the vulnerable side, fragmented employment weakens traditional employer-sponsored pensions, paid medical leave, and mortgage credit stability—concentrating economic volatility directly onto households.

To add a subtler organizational consequence of my own, rapid job-hopping can quietly erode deep, multi-year mentorship: firms hesitate to invest heavily in cultivating junior apprentices if they anticipate losing them within eighteen months.

Therefore, realizing the upside of modern work flexibility requires modernizing portable social security alongside stronger cultures of mutual investment.`,
          followUps: [
            { q: 'Does frequent job-hopping hurt an applicant’s credibility when applying for senior leadership roles?', sample: 'Moving every two to three years with clear progression of impact signals ambition, whereas switching every six months without finishing major deliverables raises valid doubts about persistence.' },
            { q: 'How should governments adapt labor laws to protect independent digital workers?', sample: 'By establishing portable social-insurance accounts funded proportionally per contract, enforcing algorithmic transparency on pay deductions, and recognizing collective bargaining rights for platform workers.' },
            { q: 'Do you believe future generations will work fewer total hours per week than people today?', sample: 'Only if productivity dividends from AI are shared equitably through collective policy; otherwise, competitive pressure historically absorbs efficiency gains into higher expectations rather than greater leisure.' }
          ]
        }
      }
    },

    // =========================================================================
    // ĐỀ C1-05: Di sản Kiến trúc, Chỉnh trang Đô thị (Gentrification) & Quyền lực Mềm
    // =========================================================================
    {
      id: 'c1-05',
      code: 'Đề C1-05',
      level: 'C1',
      targetBand: '8.5 – 10.0 (Bậc 5)',
      title: 'Di sản Kiến trúc, Chỉnh trang Phố cổ & Bản sắc Đô thị Toàn cầu hóa',
      themeVi: 'Văn hóa, Kiến trúc & Chính sách Công',
      syllabusNotesVi: [
        'Nghe hiểu C1: Nắm quy chuẩn bảo tồn kiến trúc (Part 1), tranh luận bảo tồn khu phố cổ vs thương mại hóa (Part 2) và bài giảng kiến trúc bản địa thích ứng khí hậu (Part 3).',
        'Đọc hiểu C1: Văn bản ~530 từ về "Gentrification" và bài toán giữ hồn cộng đồng trong khu phố di sản — chuẩn độ sâu cao nhất của Passage 4 VSTEP.',
        'Viết & Nói C1: Thư kiến nghị bảo tồn di sản gửi Hội đồng Nhân dân thành phố + Luận Discussion về Ngân sách công cho Nghệ thuật hàn lâm & Ngôn ngữ thiểu số; Nói Part 3 Mind-map Bản sắc trong Toàn cầu hóa.'
      ],
      listening: [
        {
          partLabel: 'Part 1 • Thông báo Di sản & Kiến trúc (Câu 1–3)',
          recordings: [
            {
              id: 'c105-l1',
              title: 'Announcement 1 — Quy chế Cải tạo Mặt tiền Khu Phố cổ Bảo tồn',
              lines: [
                {
                  speaker: 'Officer',
                  en: 'Property owners within the Grade-1 Historic Conservation Zone planning exterior facade repairs must submit architectural elevations to the Heritage Board thirty days before scaffolding is erected. Interior plumbing and electrical upgrades require no heritage clearance, provided original timber load-bearing frames and street-facing tiled roofs remain unaltered.',
                  vi: 'Chủ sở hữu nhà trong Khu Bảo tồn Phố cổ Cấp 1 dự định sửa mặt tiền bên ngoài phải nộp bản vẽ kiến trúc cho Ban Quản lý Di sản 30 ngày trước khi dựng giàn giáo. Nâng cấp điện nước nội thất không cần xin phép di sản, miễn là khung gỗ chịu lực nguyên bản và mái ngói mặt phố được giữ nguyên vẹn.'
                }
              ],
              questions: [
                {
                  qNum: 1,
                  stem: 'Which renovation requires NO clearance from the Heritage Board?',
                  options: [
                    'Replacing street-facing clay roof tiles with corrugated steel',
                    'Altering original load-bearing wooden beams',
                    'Upgrading interior electrical wiring without touching original timber frames or exterior roofs',
                    'Erecting scaffolding to repaint the historic street facade'
                  ],
                  answer: 2,
                  explainVi: 'Cải tạo điện nước nội thất không cần phép di sản với điều kiện giữ nguyên khung gỗ chịu lực và mái ngói mặt phố.'
                }
              ]
            },
            {
              id: 'c105-l2',
              title: 'Announcement 2 — Trưng bày Kiến trúc Bản địa Đông Nam Á',
              lines: [
                {
                  speaker: 'Curator',
                  en: 'Our autumn exhibition, "Cooling Without Concrete: Vernacular Architecture of Southeast Asia," opens this Friday at the Museum of Ethnology. Evening curator-led tours run every Wednesday at 6:30 p.m. and are complimentary for architecture students presenting valid IDs; audio guides in Vietnamese, English, and French are included with general admission.',
                  vi: 'Triển lãm mùa thu "Làm mát Không cần Bê tông: Kiến trúc Bản địa Đông Nam Á" khai mạc thứ Sáu này tại Bảo tàng Dân tộc học. Chuyến tham quan tối do giám tuyển dẫn dắt diễn ra mỗi thứ Tư lúc 18:30 và miễn phí cho sinh viên kiến trúc có thẻ hợp lệ; thiết bị thuyết minh tiếng Việt, Anh và Pháp đã bao gồm trong vé vào cổng phổ thông.'
                }
              ],
              questions: [
                {
                  qNum: 2,
                  stem: 'Who qualifies for free admission to Wednesday evening curator tours?',
                  options: [
                    'All foreign visitors carrying passports',
                    'Architecture students showing a valid student ID',
                    'Anyone purchasing a French audio guide',
                    'Residents living near the museum'
                  ],
                  answer: 1,
                  explainVi: '"complimentary for architecture students presenting valid IDs".'
                }
              ]
            },
            {
              id: 'c105-l3',
              title: 'Announcement 3 — Học bổng Ghi âm Lưu trữ Ngôn ngữ Thiểu số',
              lines: [
                {
                  speaker: 'Director',
                  en: 'Field linguists applying for the Endangered Languages Archival Grant should note an updated deliverable: in addition to depositing lossless audio recordings in our open university repository, grantees must co-produce an illustrated bilingual storybook with local elders for distribution to village primary schools.',
                  vi: 'Các nhà ngôn ngữ học điền dã nộp hồ sơ Quỹ Lưu trữ Ngôn ngữ Nguy cấp lưu ý hạng mục bàn giao mới: ngoài việc lưu trữ bản ghi âm chất lượng gốc tại kho mở của đại học, người nhận tài trợ phải cùng các nghệ nhân cao tuổi địa phương biên soạn một cuốn truyện tranh song ngữ phát cho trường tiểu học bản làng.'
                }
              ],
              questions: [
                {
                  qNum: 3,
                  stem: 'What new requirement has been added to the Endangered Languages Archival Grant?',
                  options: [
                    'Translating recordings exclusively into French',
                    'Co-creating an illustrated bilingual storybook with elders for local primary schools',
                    'Charging subscription fees to access the university audio archive',
                    'Restricting fieldwork strictly to coastal cities'
                  ],
                  answer: 1,
                  explainVi: 'Yêu cầu mới: phối hợp cùng các bậc cao niên biên soạn truyện tranh song ngữ tặng trường tiểu học địa phương.'
                }
              ]
            }
          ]
        },
        {
          partLabel: 'Part 2 • Hội thoại phản biện Đô thị (Câu 4–7)',
          recordings: [
            {
              id: 'c105-l4',
              title: 'Conversation — Tái thiết Khu Nhà máy Dệt Cổ 100 Tuổi thành Không gian Sáng tạo',
              lines: [
                {
                  speaker: 'Man',
                  en: 'Chi, the city council just shortlisted two proposals for the abandoned 1924 brick textile factory beside the river. A real-estate consortium wants to demolish it completely and erect three forty-story luxury condominiums, promising substantial land-auction revenue.',
                  vi: 'Chi ơi, hội đồng thành phố vừa chốt 2 phương án vào vòng cuối cho nhà máy dệt gạch đỏ xây từ năm 1924 bị bỏ hoang bên bờ sông. Một liên danh bất động sản muốn phá bỏ hoàn toàn để xây 3 tòa chung cư cao cấp 40 tầng, hứa hẹn mang lại nguồn thu đấu giá đất khổng lồ.'
                },
                {
                  speaker: 'Woman',
                  en: 'Short-term land revenue is tempting, yet once you bulldoze a century-old industrial landmark with soaring saw-tooth skylights, no budget on earth can ever recreate its authenticity. What is the second proposal?',
                  vi: 'Nguồn thu đất ngắn hạn rất hấp dẫn, nhưng một khi ủi phẳng công trình di sản công nghiệp trăm năm với hệ mái răng cưa đón sáng trời cao vút đó, chẳng ngân sách nào trên đời dựng lại được chất nguyên bản. Phương án thứ hai là gì?'
                },
                {
                  speaker: 'Man',
                  en: 'An adaptive-reuse cultural district—preserving the brick shells to house a public design library, artisan studios, affordable indie bookshops, and a riverside performance courtyard. Skeptics on the finance committee worry it will become a permanent tax drain needing annual subsidies.',
                  vi: 'Một tổ hợp văn hóa tái sử dụng thích ứng—giữ nguyên vỏ gạch cổ để đặt thư viện thiết kế công cộng, xưởng nghệ nhân, hiệu sách độc lập giá mềm và sân biểu diễn ven sông. Những người hoài nghi trong ủy ban tài chính lo ngại nó sẽ thành gánh nặng ngân sách cần trợ cấp hằng năm.'
                },
                {
                  speaker: 'Woman',
                  en: 'That financial fear is easy to address through cross-subsidization! Look at Taipei’s Songshan Cultural Park or London’s Tate Modern: leasing twenty-five percent of the complex to boutique architecture offices and riverside restaurants generates steady commercial rent that fully funds free public galleries and subsidized artisan workshops—creating enduring cultural prestige and tourism revenue without erasing urban memory.',
                  vi: 'Nỗi lo tài chính đó hoàn toàn giải quyết được bằng cơ chế trợ giá chéo! Hãy nhìn Công viên Văn hóa Tùng Sơn ở Đài Bắc hay Tate Modern ở London: cho thuê 25% diện tích cho văn phòng kiến trúc và nhà hàng ven sông tạo dòng tiền thuê ổn định nuôi trọn các phòng trưng bày miễn phí và xưởng nghệ nhân trợ giá—vừa tạo vị thế văn hóa, doanh thu du lịch bền lâu mà không xóa sổ ký ức đô thị.'
                }
              ],
              questions: [
                {
                  qNum: 4,
                  stem: 'What attracts some city officials to the real-estate consortium’s proposal?',
                  options: [
                    'It preserves the factory’s 1924 brick skylights',
                    'It promises high short-term revenue from auctioning the riverside land',
                    'It includes a free public design library on the ground floor',
                    'It prevents foreign tourists from visiting the riverfront'
                  ],
                  answer: 1,
                  explainVi: 'Hứa hẹn nguồn thu đấu giá đất lớn trong ngắn hạn ("substantial land-auction revenue").'
                },
                {
                  qNum: 5,
                  stem: 'What concern has the finance committee raised about the adaptive-reuse cultural proposal?',
                  options: [
                    'The old brick walls are completely impossible to reinforce',
                    'It might require ongoing public subsidies every year to cover operating costs',
                    'Local artists have refused to rent riverside studios',
                    'Forty-story apartments are prohibited near rivers'
                  ],
                  answer: 1,
                  explainVi: 'Lo ngại tổ hợp văn hóa sẽ trở thành gánh nặng ngân sách ("a permanent tax drain needing annual subsidies").'
                },
                {
                  qNum: 6,
                  stem: 'How does Chi propose making the heritage cultural district financially self-sustaining?',
                  options: [
                    'Charging steep entrance tickets for the public library',
                    'Using commercial rents from boutique offices and restaurants in 25% of the space to fund free cultural zones',
                    'Selling half the land to build a forty-story tower',
                    'Relying exclusively on international charity donations'
                  ],
                  answer: 1,
                  explainVi: 'Cơ chế trợ giá chéo (cross-subsidization): trích 25% diện tích cho thuê thương mại chọn lọc để nuôi toàn bộ không gian nghệ thuật miễn phí.'
                },
                {
                  qNum: 7,
                  stem: 'Why does Chi cite Songshan Cultural Park and Tate Modern?',
                  options: [
                    'To prove that brick factories are cheaper to demolish than renovate',
                    'To provide real-world proof that adaptive heritage reuse can succeed both culturally and commercially',
                    'To argue that Taipei and London lack luxury apartments',
                    'To show that public libraries should close on weekends'
                  ],
                  answer: 1,
                  explainVi: 'Dẫn chứng thực tế chứng minh tái sử dụng di sản công nghiệp vừa thành công về bản sắc văn hóa vừa tự chủ tài chính.'
                }
              ]
            }
          ]
        },
        {
          partLabel: 'Part 3 • Bài giảng Nhân học Kiến trúc C1 (Câu 8–12)',
          recordings: [
            {
              id: 'c105-l5',
              title: 'Lecture — Trí tuệ Khí hậu trong Kiến trúc Bản địa Nhiệt đới (Passive Vernacular Wisdom)',
              lines: [
                {
                  speaker: 'Professor',
                  en: 'Walk through the financial skyline of almost any tropical metropolis today and you encounter sealed glass-curtain skyscrapers cloned straight from temperate climates like Chicago or Frankfurt. Under fierce equatorial sunshine, those all-glass towers function like vertical greenhouses—trapping intense solar radiation and devouring colossal megawatts of mechanical air conditioning merely to remain habitable.',
                  vi: 'Dạo qua đường chân trời tài chính của hầu hết các đại đô thị nhiệt đới ngày nay, bạn sẽ thấy những tòa nhà chọc trời bọc kính kín mít sao chép nguyên xi từ vùng ôn đới như Chicago hay Frankfurt. Dưới nắng gắt xích đạo, các tháp kính ấy hoạt động như nhà kính thẳng đứng—giữ chặt bức xạ mặt trời và ngốn hàng megawatt điện điều hòa chỉ để có thể ở được.'
                },
                {
                  speaker: 'Professor',
                  en: 'Long before mechanical compressors existed, vernacular builders across Vietnam, Malaysia, and southern China perfected passive bioclimatic engineering through centuries of empirical trial. Traditional courtyard tube houses paired deep overhanging tiled eaves to block high midday sun, porous terracotta breeze-blocks and wooden louvered shutters to channel prevailing monsoon drafts, and shaded central lightwells with water basins that cooled rising warm air via natural stack ventilation.',
                  vi: 'Từ rất lâu trước khi máy nén điều hòa ra đời, các nghệ nhân xây dựng bản địa tại Việt Nam, Malaysia và Hoa Nam đã hoàn thiện kỹ thuật sinh khí hậu thụ động qua hàng thế kỷ thử nghiệm thực tế. Nhà ống sân trong truyền thống kết hợp mái ngói đua rộng chắn nắng trưa gay gắt, gạch bông gió đất nung cùng cửa chớp gỗ đón gió mùa, và giếng trời râm mát kèm bể nước giúp làm mát luồng khí nóng bốc lên qua thông gió ống khói tự nhiên.'
                },
                {
                  speaker: 'Professor',
                  en: 'Contemporary green architects are not advocating nostalgic wooden huts; rather, they are translating those passive thermodynamic principles into twenty-first-century materials—double-skin perforated facades, recessed planted balconies, and thermal-chimney atriums that slash building cooling energy by forty to sixty percent while reconnecting urban dwellers with breeze, daylight, and regional aesthetic identity.',
                  vi: 'Các kiến trúc sư xanh đương đại không kêu gọi quay về nhà tranh hoài cổ; đúng hơn, họ chuyển ngữ các nguyên lý nhiệt động lực thụ động đó sang vật liệu thế kỷ 21—mặt đứng hai lớp đục lỗ, ban công cây xanh lùi sâu và giếng trời ống khói nhiệt giúp cắt giảm 40–60% điện năng làm mát đồng thời kết nối lại cư dân đô thị với gió trời, ánh sáng tự nhiên và bản sắc thẩm mỹ bản địa.'
                }
              ],
              questions: [
                {
                  qNum: 8,
                  stem: 'Why does the professor compare tropical glass-curtain skyscrapers to "vertical greenhouses"?',
                  options: [
                    'They grow organic vegetables on every office balcony',
                    'Sealed glass exteriors trap intense solar heat, forcing massive air-conditioning energy use',
                    'Their green-tinted windows block natural daylight completely',
                    'They require wooden frames imported from Chicago'
                  ],
                  answer: 1,
                  explainVi: 'Tháp kính kín mít giữ nhiệt bức xạ mạnh dưới nắng nhiệt đới, ngốn lượng điện điều hòa khổng lồ.'
                },
                {
                  qNum: 9,
                  stem: 'How did traditional courtyard houses cool indoor spaces without electricity?',
                  options: [
                    'Through overhanging eaves, louvered shutters, breeze-blocks, and shaded water-cooled lightwells',
                    'By sealing windows airtight with thick glass sheets',
                    'By building underground concrete bunkers beneath rivers',
                    'By painting roofs shiny metallic black'
                  ],
                  answer: 0,
                  explainVi: 'Kết hợp mái đua sâu chắn nắng, cửa chớp gỗ, gạch bông gió và giếng trời kèm bể nước tạo thông gió đối lưu tự nhiên.'
                },
                {
                  qNum: 10,
                  stem: 'How are modern green architects applying vernacular principles today?',
                  options: [
                    'By banning high-rise buildings across Southeast Asia',
                    'By adapting passive cooling physics into modern perforated facades, recessed green balconies, and thermal atriums',
                    'By rebuilding historical palaces strictly from antique timber',
                    'By removing all windows from commercial towers'
                  ],
                  answer: 1,
                  explainVi: 'Chuyển hóa nguyên lý nhiệt động lực truyền thống sang ngôn ngữ kiến trúc hiện đại (mặt đứng 2 lớp, ban công cây lùi sâu, ống khói nhiệt).'
                },
                {
                  qNum: 11,
                  stem: 'By how much can modern bioclimatic designs cut building cooling energy according to the lecture?',
                  options: ['5 to 10 percent', '15 to 20 percent', '40 to 60 percent', 'Exactly 100 percent'],
                  answer: 2,
                  explainVi: '"slash building cooling energy by forty to sixty percent".'
                },
                {
                  qNum: 12,
                  stem: 'What dual benefit do contemporary bioclimatic buildings deliver beyond energy savings?',
                  options: [
                    'Cheaper imported glass and faster elevator speeds',
                    'Restoring human connection to natural airflow, daylight, and distinctive regional identity',
                    'Eliminating the need for urban parks altogether',
                    'Making every tropical skyline look identical to Frankfurt'
                  ],
                  answer: 1,
                  explainVi: 'Vừa tiết kiệm 40–60% điện làm mát, vừa kết nối con người với gió tự nhiên, ánh sáng và bản sắc thẩm mỹ vùng miền.'
                }
              ]
            }
          ]
        }
      ],
      reading: {
        title: 'Museumification or Living Soul? Navigating Gentrification in Historic Urban Quarters',
        topicVi: 'Đô thị học, Bảo tồn Di sản & Công bằng Xã hội',
        wordCount: 535,
        passageHtml: `
          <p><span class="para-tag">[1]</span> Across historic districts from Kyoto and Lisbon to Hoi An and Hanoi’s Old Quarter, municipal preservation has scored an undeniable architectural triumph: crumbling merchant townhouses once slated for demolition have been meticulously restored, power cables buried underground, and cobblestone lanes transformed into pedestrian promenades. <mark class="ev-mark" data-ev="c105r1">Yet urban geographers increasingly document a bitter paradox trailing behind successful restoration: the very charm that attracts boutique hotels and global tourists frequently prices out the multigenerational families whose daily crafts and customs originally endowed those streets with soul.</mark></p>

          <p><span class="para-tag">[2]</span> Sociologists analyze this displacement through the lens of "heritage gentrification." <mark class="ev-mark" data-ev="c105r2">Once a historic quarter earns international acclaim, speculative real-estate investment drives commercial leases and property taxes skyward within a few seasons.</mark> Neighborhood tailors, traditional medicine apothecaries, hardware shops, and family noodle stalls—businesses operating on modest local margins—cannot match the rents offered by international coffee chains, souvenir boutiques, or short-term vacation-rental operators. <mark class="ev-mark" data-ev="c105r3">Gradually, a bustling residential ecosystem hollows out into a "museumified" stage set: impeccably photographed by day, eerily deserted after tour buses depart at dusk.</mark></p>

          <p><span class="para-tag">[3]</span> Preserving stone facades while losing living inhabitants fundamentally misunderstands what makes historic cities resilient. <span class="ins-marker">[A]</span> <mark class="ev-mark" data-ev="c105r4">As urbanist Jane Jacobs famously demonstrated, street safety, cultural continuity, and civic warmth depend on "eyes on the street"—ordinary elders sweeping doorsteps, children walking to neighborhood primary schools, and shopkeepers exchanging daily gossip.</mark> <span class="ins-marker">[B]</span> <mark class="ev-mark" data-ev="c105r5">Ironically, over-commercialized tourist enclaves often defeat their own economic premise: discerning travelers eventually grow weary of identical magnet stalls and manicured shells devoid of authentic local rhythm.</mark> <span class="ins-marker">[C]</span> Once local schools close for lack of resident children, reversing demographic hollowing becomes exceedingly difficult. <span class="ins-marker">[D]</span></p>

          <p><span class="para-tag">[4]</span> Encouragingly, several heritage municipalities are proving that architectural revival need not entail social eviction. <mark class="ev-mark" data-ev="c105r6">In Vienna and Bologna, city authorities deploy "community land trusts" and long-term commercial rent caps reserved specifically for legacy artisans, neighborhood grocers, and residential families—shielding everyday livelihoods from speculative spikes.</mark> Simultaneously, regulating short-term holiday apartment conversions and dedicating a share of tourist hotel levies to subsidize structural roof repairs for low-income homeowners ensures original residents share directly in preservation’s <mark class="ev-mark" data-ev="c105r7">windfall</mark> rather than fleeing <mark class="ev-mark" data-ev="c105r8">it</mark>.</p>

          <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="c105r9">Ultimately, historic conservation faces a clear ethical choice between curating inanimate backdrops for transient visitors and sustaining living neighborhoods for citizens.</mark> <mark class="ev-mark" data-ev="c105r10">Cities that pair brick-and-mortar restoration with equitable housing protections keep their oldest streets vibrant, unscripted, and genuinely welcoming—to residents and travelers alike.</mark></p>
        `,
        questions: [
          {
            id: 'c105r1', qNum: 1, type: 'Detail',
            stem: 'What paradox of historic district restoration is presented in paragraph 1?',
            options: [
              'Restoring old townhouses destroys underground electricity cables',
              'Architectural revival attracts tourism and capital that inadvertently push out the long-term families who gave the district its living character',
              'Tourists dislike cobblestone pedestrian lanes in historic Asian quarters',
              'Municipal governments refuse to repair crumbling facades'
            ],
            answer: 1, evidenceId: 'c105r1',
            explainVi: 'Chính sự hồi sinh kiến trúc thu hút khách sạn và du lịch lại đẩy giá lên cao khiến các gia đình cư dân nhiều thế hệ tạo nên linh hồn khu phố phải rời đi.'
          },
          {
            id: 'c105r2', qNum: 2, type: 'Detail',
            stem: 'How does "heritage gentrification" alter the commercial mix of historic quarters (paragraph 2)?',
            options: [
              'Traditional apothecaries and family eateries outbid global coffee chains',
              'Soaring rents driven by real-estate speculation replace modest local trades with chain cafes, souvenir shops, and holiday rentals',
              'Municipalities ban international visitors from renting apartments',
              'Property taxes drop steeply after a district wins international acclaim'
            ],
            answer: 1, evidenceId: 'c105r2',
            explainVi: 'Đầu cơ bất động sản đẩy tiền thuê tăng vọt, đánh bật tiệm may, hiệu thuốc bắc, quán ăn gia đình và thay bằng chuỗi cà phê, cửa hàng lưu niệm.'
          },
          {
            id: 'c105r3', qNum: 3, type: 'Vocab',
            stem: 'What does the author mean by describing a hollowed-out historic district as a "museumified stage set" (paragraph 2)?',
            options: [
              'A thriving center for contemporary museum research',
              'A visually polished shell curated for daytime photos but emptied of genuine everyday residential life',
              'An outdoor theater staging traditional folk operas every night',
              'A protected archeological dig closed to pedestrians'
            ],
            answer: 1, evidenceId: 'c105r3',
            explainVi: 'Phim trường "bảo tàng hóa": đẹp hoàn hảo để chụp ảnh ban ngày nhưng vắng lặng vô hồn khi xe du lịch rời đi lúc tối.'
          },
          {
            id: 'c105r4', qNum: 4, type: 'Detail',
            stem: 'According to Jane Jacobs’s principle cited in paragraph 3, what sustains authentic street safety and vitality?',
            options: [
              'Installing surveillance cameras on every souvenir boutique',
              'Active daily presence of ordinary residents, elders, children, and local shopkeepers',
              'Restricting historic streets strictly to daytime tour buses',
              'Replacing primary schools with luxury boutique hotels'
            ],
            answer: 1, evidenceId: 'c105r4',
            explainVi: 'Khái niệm "eyes on the street": sự hiện diện sống động hằng ngày của người dân thường, cụ già quét bậc thềm, trẻ em đi học và chủ tiệm bản địa.'
          },
          {
            id: 'c105r5', qNum: 5, type: 'Insertion',
            stem: 'In which position — [A], [B], [C], or [D] — in paragraph 3 would the following sentence best fit?\n"When those everyday routines vanish, historic lanes lose not only their civic warmth, but eventually their appeal to visitors as well."',
            options: ['[A]', '[B]', '[C]', '[D]'],
            answer: 1, evidenceId: 'c105r5',
            explainVi: 'Trước [B] mô tả các sinh hoạt thường nhật ("ordinary elders sweeping... children walking..."); câu chèn nối bằng "When those everyday routines vanish... lose their appeal to visitors as well" dẫn trực tiếp sang câu sau [B] ("Ironically, over-commercialized tourist enclaves often defeat their own economic premise...").'
          },
          {
            id: 'c105r6', qNum: 6, type: 'Detail',
            stem: 'Which policy instruments have Vienna and Bologna used to keep original artisans and families in historic centers?',
            options: [
              'Demolishing heritage buildings to build cheaper suburban malls',
              'Community land trusts and targeted commercial rent caps protecting legacy trades and residents',
              'Banning tourists from taking photographs after 5:00 p.m.',
              'Transferring ownership of historic homes to vacation-rental platforms'
            ],
            answer: 1, evidenceId: 'c105r6',
            explainVi: 'Dùng quỹ đất cộng đồng ("community land trusts") và trần giá thuê thương mại dài hạn dành riêng cho nghệ nhân lâu năm, cửa hàng tạp hóa địa phương và hộ dân.'
          },
          {
            id: 'c105r7', qNum: 7, type: 'Vocab',
            stem: 'The word "windfall" in paragraph 4 is closest in meaning to ______.',
            options: ['financial gain or bonanza', 'destructive storm', 'architectural flaw', 'legal prohibition'],
            answer: 0, evidenceId: 'c105r7',
            explainVi: '"Preservation’s windfall" = khoản lợi ích tài chính dồi dào sinh ra từ quá trình bảo tồn và du lịch.'
          },
          {
            id: 'c105r8', qNum: 8, type: 'Reference',
            stem: 'The word "it" at the end of paragraph 4 ("rather than fleeing it") refers to ______.',
            options: ['a tourist hotel levy', 'preservation’s windfall (the economic boom from restoration)', 'a structural roof repair', 'a community land trust'],
            answer: 1, evidenceId: 'c105r8',
            explainVi: 'Trích thuế du lịch hỗ trợ sửa mái nhà cho hộ thu nhập thấp giúp cư dân gốc được hưởng chung thành quả kinh tế ("share directly in preservation’s windfall") thay vì phải chạy trốn khỏi nó.'
          },
          {
            id: 'c105r9', qNum: 9, type: 'Attitude',
            stem: 'What best describes the author’s tone in paragraph 5?',
            options: [
              'Pessimistic that gentrification can ever be regulated',
              'Principled and constructive, urging equitable housing safeguards alongside physical restoration',
              'Hostile toward all international tourism in historic cities',
              'Indifferent to whether local residents stay or relocate'
            ],
            answer: 1, evidenceId: 'c105r9',
            explainVi: 'Lập trường nhân văn và mang tính xây dựng cao: đặt rõ lựa chọn đạo đức và chỉ ra rằng bảo vệ nhà ở công bằng giúp phố cổ sống động cho cả cư dân lẫn du khách.'
          },
          {
            id: 'c105r10', qNum: 10, type: 'Main Idea',
            stem: 'Which title best encapsulates the central thesis of the passage?',
            options: [
              'Why Cobblestone Streets Increase Urban Maintenance Costs',
              'Protecting Both Historic Architecture and Living Communities Against Displacement',
              'How Luxury Hotels Revitalize Deserted Industrial Suburbs',
              'The Economic Triumph of Short-Term Vacation Rentals'
            ],
            answer: 1, evidenceId: 'c105r10',
            explainVi: 'Xuyên suốt toàn bài: bảo tồn di sản đích thực phải bảo vệ cả công trình kiến trúc lẫn cộng đồng cư dân sống trong đó khỏi làn sóng đẩy đuổi do tăng giá thuê.'
          }
        ]
      },
      writing: {
        task1: {
          register: 'Thư kiến nghị Công dân C1 (Formal Civic Petition Letter • ≥150 từ • 1/3 điểm)',
          title: 'Kiến nghị Bảo tồn Rạp chiếu phim Cổ 1938 trước Dự án Phá dỡ Xây Trung tâm Thương mại',
          promptEn: `Your City Council is considering a private developer’s request to demolish the historic 1938 Lotus Cinema—a beloved Art Deco landmark in the city center—to construct an underground parking garage and luxury shopping mall.

Write a formal letter to the Chairperson of the City Council. In your letter, you should:
• articulate the architectural and civic-memory value of the 1938 Lotus Cinema;
• argue why demolishing it for another shopping mall is shortsighted both culturally and economically;
• propose an adaptive-reuse compromise (preserving the facade and main hall as an independent arts cinema and cultural café while locating commercial retail on an adjacent empty lot).`,
          outlineVi: [
            'Mở thư: Viết với tư cách cư dân và hội viên Hội Kiến trúc Đô thị kiến nghị bảo tồn Rạp Sen 1938 trước kỳ họp Hội đồng Nhân dân sắp tới.',
            'Thân thư 1: Khẳng định giá trị kiến trúc Art Deco nhiệt đới hiếm có và vai trò neo giữ ký ức tập thể 3 thế hệ người dân; chỉ ra khu trung tâm đã dư thừa mặt bằng trung tâm thương mại nên phá di sản không thể phục hồi là thiển cận.',
            'Thân thư 2: Đề xuất phương án dung hòa tái sử dụng thích ứng (giữ nguyên mặt tiền và khán phòng chính làm rạp phim nghệ thuật, không gian triển lãm & cà phê văn hóa tự chủ thu chi; chuyển bãi xe và khối thương mại mới sang khu đất trống kế cận).',
            'Kết thư: Đề nghị tổ chức phiên điều trần tham vấn công chúng + Yours faithfully.'
          ],
          phrases: [
            'I am writing as a long-term resident and urban-design researcher to respectfully urge the City Council to reconsider...',
            'Constructed in 1938, the Lotus Cinema is far more than aging masonry; it embodies...',
            'Plausible as short-term commercial leasing may appear, sacrificing an irreplaceable landmark for yet another retail mall is profoundly shortsighted.',
            'Happily, heritage preservation and downtown vitality need not be mutually exclusive.',
            'I respectfully urge the Council to convene an open public hearing before any demolition permit is granted.'
          ],
          modelEn: `Dear Chairperson of the City Council,

I am writing as a longtime resident and urban heritage researcher to respectfully urge the Council to reject the proposed demolition of the 1938 Lotus Cinema in favor of adaptive preservation.

Designed in rare tropical Art Deco style with shaded verandas and hand-cast geometric plasterwork, the Lotus Cinema represents far more than aging masonry: for nearly nine decades, it has anchored our city’s collective civic memory across three generations. Plausible as the developer’s short-term commercial projections may appear, sacrificing an irreplaceable architectural landmark for yet another luxury shopping mall—in a downtown district already grappling with vacant retail floors—would prove both culturally impoverished and economically shortsighted.

Happily, heritage stewardship and commercial revitalization represent a false dichotomy. Rather than bulldozing the structure, the city could partner with cultural foundations to restore the historic facade and auditorium as a self-sustaining independent film house, archival gallery, and book café, while directing new parking and retail construction onto the vacant municipal parcel two blocks east. Comparable adaptive-reuse projects across Asia have demonstrated that authentic cultural landmarks drive far steadier foot traffic and international prestige than generic glass malls.

I respectfully encourage the Council to hold an open public consultation before issuing any demolition clearance.

Yours faithfully,
Nguyen Thu Ha`,
          rubricVi: 'Đạt chuẩn C1 xuất sắc (9.5): Ngôn ngữ kiến nghị công dân hào sảng, sắc bén nhưng đầy tính xây dựng với giải pháp đất thay thế thực tế ("the vacant municipal parcel two blocks east"), ~215 từ.'
        },
        task2: {
          essayType: 'Thảo luận 2 chiều & Đánh giá C1 (Discussion & Opinion Essay • ≥280 từ • 2/3 điểm)',
          title: 'Ngân sách Nhà nước có nên tài trợ cho Nghệ thuật Hàn lâm và Bảo tồn Ngôn ngữ Thiểu số?',
          promptEn: `Some taxpayers argue that governments with limited budgets should stop funding classical arts, public museums, and minority-language preservation, redirecting every cent exclusively to hospitals, roads, and schools. Others contend that public patronage of culture and linguistic diversity is indispensable to a healthy nation.

Discuss both viewpoints and present your own reasoned position. Write at least 250 words.`,
          outlineVi: [
            'Mở bài: Đặt vấn đề tranh luận về phân bổ ngân sách tài khóa hữu hạn giữa hạ tầng thiết yếu (y tế, giáo dục, đường sá) và tài trợ văn hóa/ngôn ngữ thiểu số + Quan điểm C1 rõ ràng: Không nên đặt hai lĩnh vực ở thế triệt tiêu nhau (false dichotomy); trong khi y tế và giáo dục đương nhiên giữ tỷ trọng lớn nhất, một tỷ lệ ngân sách khiêm tốn nhưng ổn định cho nghệ thuật và ngôn ngữ nguy cấp là hoàn toàn không thể thiếu.',
            'Thân bài 1 — Phân tích lý lẽ của phe ưu tiên hạ tầng vật chất (View 1): Ngân sách công luôn hữu hạn; khi bệnh viện tuyến huyện quá tải hoặc đường nông thôn xuống cấp, người dân dễ bức xúc nếu thấy chi tiền lớn cho các nhà hát hàn lâm vốn chỉ một nhóm nhỏ giới thượng lưu lui tới.',
            'Thân bài 2 — Phân tích lý lẽ của phe bảo vệ tài trợ văn hóa & quan điểm tác giả (View 2 + Opinion): Thị trường tự do chỉ nuôi sống giải trí thương mại ăn khách tức thì, không bao giờ tự bảo tồn được ngôn ngữ bản địa hay di sản nhạc cổ (mất một ngôn ngữ là mất vĩnh viễn kho tri thức thực vật, lịch sử và thế giới quan nhân loại); thực tế ngân sách văn hóa thường chỉ chiếm dưới 1% chi tiêu công nhưng lại tạo quyền lực mềm, du lịch chiều sâu và sự gắn kết tinh thần dân tộc → Cần quản trị minh bạch, mở cửa bảo tàng miễn phí cho học sinh thay vì cắt bỏ.',
            'Kết bài: Khẳng định hạ tầng nuôi sống thể xác, còn văn hóa và ngôn ngữ nuôi dưỡng linh hồn cộng đồng — cả hai đều xứng đáng có vị trí tương xứng trong ngân sách quốc gia.'
          ],
          phrases: [
            'Deciding how to allocate finite public revenue inevitably sparks intense debate between immediate material needs and cultural stewardship.',
            'Those demanding an end to state arts subsidies raise an understandable utilitarian concern.',
            'Nevertheless, treating healthcare and cultural preservation as mutually exclusive adversaries creates a false dichotomy.',
            'Left entirely to commercial market forces, non-profit heritage and endangered minority languages face silent extinction.',
            'In conclusion, while essential clinical and educational infrastructure must command the lion’s share of taxation, modest public patronage of culture remains vital...'
          ],
          modelEn: `Deciding how to allocate finite public revenue inevitably sparks tension between urgent material infrastructure and long-term cultural stewardship. While critics argue that state funds should flow exclusively toward hospitals, highways, and schools, others insist that public patronage of the arts and endangered languages is essential to national vitality. Although core healthcare and education must unquestionably command the lion’s share of budgets, I firmly believe that modest, well-governed state funding for culture remains indispensable.

Opponents of cultural subsidies advance an understandable utilitarian case. In developing and wealthy nations alike, overcrowded clinics, underpaid rural teachers, and aging drainage systems represent tangible daily hardships. Taxpayers understandably bristle when public funds appear to subsidize elite opera houses or prestigious exhibitions patronized predominantly by affluent urban audiences. From a strictly short-term fiscal perspective, redirecting arts grants toward essential public utilities seems intuitively fairer and more pragmatic.

Nevertheless, pitting hospitals against heritage creates a false dichotomy that misunderstands both public finance and market failure. In reality, cultural and linguistic preservation typically absorbs less than one percent of national budgets—trimming it would scarcely resolve structural healthcare deficits, yet cutting it would inflict irreversible cultural loss. Commercial markets excel at funding blockbuster entertainment, but they will never profitably sustain endangered indigenous languages, folk polyphony, or non-commercial archival museums. Once a minority tongue vanishes for lack of bilingual schooling and documentation, humanity permanently forfeits centuries of ecological wisdom, oral history, and unique cognitive perspectives. Furthermore, accessible public museums, free regional libraries, and flourishing creative arts nurture civic empathy, project enduring international soft power, and anchor high-value cultural tourism that repays initial public investment many times over.

In conclusion, the proper remedy for elitist arts spending is democratic reform—ensuring free student access and regional distribution—rather than abolition. Just as roads and clinics sustain a nation’s physical survival, shared cultural memory and linguistic diversity sustain the meaning of that survival.`,
          rubricVi: 'Đạt chuẩn C1 xuất sắc (9.5): Cấu trúc lập luận sắc bén đẳng cấp quốc tế, chỉ ra "tỷ trọng dưới 1%" (fiscal realism) và "thất bại thị trường" (market failure) trong bảo tồn ngôn ngữ thiểu số, kết bài đầy âm hưởng triết lý, ~325 từ.'
        }
      },
      speaking: {
        part1: [
          {
            topicEn: 'Let’s talk about architecture and city aesthetics.',
            questions: [
              { q: 'Do you feel more drawn to historic architecture or sleek modern skyscrapers?', sample: 'I am far more drawn to human-scale historic quarters—weathered yellow plaster walls, shaded balconies, and tiled courtyards carry quiet warmth and texture that uniform glass towers rarely match.' },
              { q: 'Is there a particular old building in Vietnam you hope will always be preserved?', sample: 'Hanoi’s Long Bien Bridge and the centuries-old wooden shophouses of Hoi An—both embody remarkable engineering resilience and unmistakable historical character.' },
              { q: 'How does the visual beauty of a neighborhood affect people’s daily mood?', sample: 'Profoundly. Walking past mature trees, harmonious facades, and lively street cafés subtly calms nervous tension compared to commuting along gray, treeless concrete expressways.' }
            ]
          },
          {
            topicEn: 'Now, let’s talk about languages and cultural memory.',
            questions: [
              { q: 'Why does the disappearance of a small ethnic language matter to the wider world?', sample: 'Every language encodes distinct ecological knowledge, poetry, and ways of framing human relationships; losing one narrows humanity’s collective intellectual library permanently.' },
              { q: 'Do you think globalization is making young people less interested in local history?', sample: 'Not necessarily—many Vietnamese Gen-Z creators now use short documentaries, modern fashion, and graphic novels to revive imperial history and folk painting with fresh pride.' },
              { q: 'What museum or cultural exhibition left the strongest impression on you?', sample: 'The Vietnam Museum of Ethnology impressed me deeply because its full-scale outdoor communal houses let visitors step physically inside architectural traditions from fifty-four ethnic communities.' }
            ]
          }
        ],
        part2: {
          situationEn: 'A historic riverside quarter in your city is being revitalized to boost cultural tourism while keeping the neighborhood livable for local residents. Three management strategies are proposed:',
          options: [
            { label: 'Option A', text: 'A mixed-stewardship model capping commercial chain shops, subsidizing legacy artisan rents, and opening weekend pedestrian craft markets' },
            { label: 'Option B', text: 'Turning the entire quarter into a gated ticketed theme park operated by one private resort corporation' },
            { label: 'Option C', text: 'Leaving the district completely unregulated so market forces decide which historic buildings stay or get rebuilt' }
          ],
          frameworkVi: [
            'Chọn Option A (Mô hình quản trị hỗn hợp: giới hạn chuỗi thương hiệu đại trà, trợ giá thuê cho nghệ nhân bản địa và mở chợ thủ công đi bộ cuối tuần).',
            '2 ưu điểm C1: (1) Giữ trọn sức sống thật của cư dân bản địa lẫn bản sắc kiến trúc, chống "bảo tàng hóa" vô hồn; (2) Mang lại trải nghiệm chân thực khiến du khách chất lượng cao quay lại nhiều lần và nguồn thu chảy thẳng vào cộng đồng.',
            'Phản biện B & C: Giao thành công viên bán vé khép kín biến di sản sống thành sân khấu thương mại giả tạo và đẩy dân gốc ra ngoài; buông lỏng hoàn toàn cho thị trường sẽ dẫn đến phá dỡ nhà cổ, đồng hóa thành chuỗi cửa hàng rập khuôn mất sạch sức hút.'
          ],
          modelSpeech: `Revitalizing a historic riverside quarter requires protecting the delicate alchemy between architectural beauty and living community life. Seen through that lens, Option A—a mixed-stewardship model that curbs generic retail chains, supports legacy artisan rents, and hosts lively weekend pedestrian craft markets—is far and away the wisest path.

Two clear strengths elevate this strategy. First, safeguarding affordable spaces for longtime families and traditional craftspeople preserves the authentic human rhythm—daily street life, local eateries, and real workshops—that discerning visitors travel thousands of miles to experience. Second, pedestrianized weekend craft markets channel tourism earnings directly to neighborhood artisans rather than distant corporate shareholders.

Neither alternative protects long-term value. Converting a living quarter into a gated, ticketed theme park evicts ordinary neighbors and reduces genuine heritage to a sterile commercial backdrop. At the opposite extreme, leaving development entirely unregulated invites speculative demolition and cookie-cutter chains that erase the district’s distinctive character within a decade.

Therefore, balanced public-community stewardship sustains both living heritage and enduring economic prosperity.`
        },
        part3: {
          centralTopic: 'Preserving local cultural identity matters deeply in an age of globalization',
          nodes: {
            top: 'Anchors collective belonging & pride',
            left: 'Protects linguistic & artistic diversity',
            right: 'Distinguishes nations in global tourism',
            ownIdea: '[Your own idea] → Inspires climate-smart modern design'
          },
          modelSpeech: `As global digital platforms and multinational franchises make city skylines and consumer habits look increasingly interchangeable, intentionally preserving local cultural identity has become more vital than ever.

First, shared traditions, culinary rituals, and historic streetscapes anchor psychological belonging, grounding citizens amidst rapid socioeconomic upheaval. Second, safeguarding regional dialects, folk music, and indigenous crafts preserves irreplaceable artistic and ecological diversity that global monoculture cannot replicate. Third, from an economic standpoint, unmistakable local character is a country’s strongest asset in high-value cultural tourism and international soft power—travelers seek Hanoi’s tiled alleys or Hue’s culinary refinement precisely because they cannot be duplicated elsewhere.

Adding a practical dimension of my own, vernacular heritage frequently inspires climate-smart contemporary innovation: ancient Vietnamese passive-cooling courtyard houses and natural botanical dyes offer proven blueprints for sustainable twenty-first-century architecture and fashion.

Ultimately, embracing global connectivity does not require erasing local roots; the most confident modern societies engage the world precisely from the strength of their own distinct identity.`,
          followUps: [
            { q: 'Can cultural traditions change to fit modern gender equality and lifestyles without losing authenticity?', sample: 'Absolutely—living cultures have always evolved ethically. Keeping the warmth of family reunions while sharing holiday cooking equally among men and women strengthens tradition rather than betraying it.' },
            { q: 'How can young Vietnamese artists make traditional arts appealing to global audiences?', sample: 'By mastering authentic foundational motifs—like silk lacquer, ca tru vocals, or bamboo craftsmanship—and fusing them boldly with contemporary cinema, minimalist industrial design, and interactive digital storytelling.' },
            { q: 'Is learning English widely a threat to the richness of a nation’s mother tongue?', sample: 'Not when national literature, clear media journalism, and bilingual education remain strong. True multilingualism widens intellectual horizons while deepening appreciation for the subtle beauty of one’s own native language.' }
          ]
        }
      }
    }
  ];

  if (Array.isArray(window.VSTEP_EXAMS_C1)) {
    window.VSTEP_EXAMS_C1 = window.VSTEP_EXAMS_C1.concat(MORE_C1);
  } else {
    window.VSTEP_EXAMS_C1 = MORE_C1;
  }
})();

{
  const exam = window.VSTEP_EXAMS_C1.find(e => e.id === "c1-04");
  exam.reading = [exam.reading].flat().concat({
  "title": "Friday's closed door",
  "topicVi": "Phân bố lại công việc trong tuần rút ngắn",
  "wordCount": 527,
  "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"c1-04-q11p1\">On the first Friday of a trial at Larch Street Press, the office door stayed locked and the lights remained off. The managing director photographed the dark windows for a presentation on the firm's new four-day week. Staff would retain their salaries while the firm attempted to complete the same work in fewer hours. The photograph proved one part of the claim rather well: nobody was working at those particular desks. Whether the work associated with the desks had also stopped was a question the photograph could scarcely be expected to answer. It was a question the director had not initially thought to ask.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"c1-04-q11p2\">For the first month the firm compared completed book orders with the previous month's total. Output remained steady. Several meetings had been shortened, and editors began sending written comments before discussions so that disagreements could be addressed directly. Those changes plausibly saved time. Meanwhile a freelance proofreader noticed that files which used to reach her on Friday were now arriving late on Thursday with a request for corrections by Monday morning. She earned a fee per book, not per day. For the firm, the work appeared to finish on Thursday. For her, Thursday marked the start of an unexpectedly crowded weekend.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"c1-04-q11p3\">The director objected that the proofreader was free to refuse. She agreed: there was no clause requiring her to take any particular job. Yet refusing three consecutive books might persuade the press that it needed a different regular proofreader. The formal right to decline did not tell the director what exercising that right would cost. Equally, her account did not prove that shorter weeks necessarily harmed freelancers. What it exposed was a boundary in the firm's definition of staff time. A book could cross that boundary halfway through production, carrying its unfinished tasks with it.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"c1-04-q11p4\">A second difficulty arose when the press compared workers by the number of manuscripts they completed. One editor dealt mainly with established authors whose drafts arrived almost ready for print. Another worked with first-time writers and spent much of each morning helping them decide what to remove before a manuscript was even submitted. Counting completed manuscripts rewarded the first editor's week while concealing work that made the second editor's future weeks possible. The editors proposed following a small number of books through the entire process, recording when a decision was made, who took it and how long the book then waited for the next person.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"c1-04-q11p5\">These records did not yield a dramatic verdict for or against the trial. They revealed a meeting that could safely disappear, a proof deadline that needed to move, and a queue caused by a single person being authorised to approve a cover. The press kept the shorter week and negotiated delivery dates with its freelancers before announcing them to authors. In the next presentation the director still used the photograph of the dark office, but placed a page from one book's production diary beside it. The first picture showed a change in the timetable. The second helped the audience judge whether the change had bought leisure by organising work better or merely by moving the rest of the work out of sight.</mark></p>",
  "questions": [
    {
      "qNum": 11,
      "id": "c1-04-q11i0",
      "evidenceId": "c1-04-q11p1",
      "type": "Scope",
      "stem": "What does the dark-office photograph establish directly?",
      "options": [
        "A reduction in the labour required per book",
        "An increase in staff leisure throughout the supply chain",
        "Absence from a particular workspace on Friday",
        "Unchanged output over the month"
      ],
      "answer": 2,
      "explainVi": "Ảnh xác nhận không ai ở bàn đó, không đo công việc nơi khác."
    },
    {
      "qNum": 12,
      "id": "c1-04-q11i1",
      "evidenceId": "c1-04-q11p1",
      "type": "Inference",
      "stem": "Which assumption is called into question at the outset?",
      "options": [
        "Closing a workplace means its associated tasks stop",
        "Salaries influence recruitment",
        "Printing requires a production timetable",
        "A photograph can document office opening"
      ],
      "answer": 0,
      "explainVi": "Câu hỏi mở đầu tách đóng cửa khỏi ngừng toàn bộ việc liên quan."
    },
    {
      "qNum": 13,
      "id": "c1-04-q11i2",
      "evidenceId": "c1-04-q11p2",
      "type": "Evidence",
      "stem": "What change plausibly increased internal efficiency?",
      "options": [
        "Sending all files to the printer on Monday",
        "Paying freelancers a fixed monthly salary",
        "Requiring authors to proofread at home",
        "Discussing disagreements after written preparation"
      ],
      "answer": 3,
      "explainVi": "Góp ý trước giúp tập trung thẳng vào điểm bất đồng."
    },
    {
      "qNum": 14,
      "id": "c1-04-q11i3",
      "evidenceId": "c1-04-q11p2",
      "type": "Contrast",
      "stem": "How did Thursday acquire different meanings for the parties?",
      "options": [
        "It changed from a paid day to an unpaid day for editors",
        "An apparent finish for the firm became a workload peak outside it",
        "It became the freelancer's new day off",
        "It marked an end to negotiation for authors"
      ],
      "answer": 1,
      "explainVi": "File rời công ty nhưng bắt đầu dồn việc cuối tuần cho người hiệu đính."
    },
    {
      "qNum": 15,
      "id": "c1-04-q11i4",
      "evidenceId": "c1-04-q11p3",
      "type": "Reasoning",
      "stem": "Why is the freedom to reject work an incomplete defence?",
      "options": [
        "Refusal may affect access to future commissions",
        "The proofreader was contractually required to accept",
        "Refusal was possible only on Fridays",
        "The press had promised permanent employment"
      ],
      "answer": 0,
      "explainVi": "Từ chối liên tiếp có thể khiến nhà xuất bản tìm người khác."
    },
    {
      "qNum": 16,
      "id": "c1-04-q11i5",
      "evidenceId": "c1-04-q11p3",
      "type": "Qualification",
      "stem": "What does the proofreader's account stop short of showing?",
      "options": [
        "The firm overlooked some work outside its payroll",
        "Files could transfer unfinished tasks",
        "Shorter working weeks inevitably disadvantage freelancers",
        "A per-book fee differed from a daily wage"
      ],
      "answer": 2,
      "explainVi": "Tác giả nói trường hợp này chỉ lộ ranh giới đo, chưa chứng minh mọi tuần ngắn đều hại."
    },
    {
      "qNum": 17,
      "id": "c1-04-q11i6",
      "evidenceId": "c1-04-q11p4",
      "type": "Limitation",
      "stem": "Whose work could manuscript totals understate most?",
      "options": [
        "An author whose draft arrives nearly complete",
        "A printer counting finished copies",
        "An editor receiving already polished manuscripts",
        "An editor who develops drafts before formal submission"
      ],
      "answer": 3,
      "explainVi": "Công giúp tác giả mới trước khi có bản nộp không xuất hiện ở số hoàn thành."
    },
    {
      "qNum": 18,
      "id": "c1-04-q11i7",
      "evidenceId": "c1-04-q11p4",
      "type": "Method",
      "stem": "What distinction would tracking a book make visible?",
      "options": [
        "Active decisions versus time waiting between people",
        "Published books versus unpublished authors alone",
        "Editorial work versus salary rates alone",
        "Thursday output versus Friday output alone"
      ],
      "answer": 0,
      "explainVi": "Nhật ký ghi người quyết định, thời điểm rồi thời gian chờ tiếp."
    },
    {
      "qNum": 19,
      "id": "c1-04-q11i8",
      "evidenceId": "c1-04-q11p5",
      "type": "Detail",
      "stem": "What bottleneck had little to do with the length of a meeting?",
      "options": [
        "Freelancers could no longer proofread manuscripts",
        "Authors refused written comments",
        "Only one person could approve a cover",
        "The printer closed every Thursday"
      ],
      "answer": 2,
      "explainVi": "Quyền duyệt bìa tập trung một người tạo hàng chờ."
    },
    {
      "qNum": 20,
      "id": "c1-04-q11i9",
      "evidenceId": "c1-04-q11p5",
      "type": "Purpose",
      "stem": "Why pair the diary with the photograph?",
      "options": [
        "To demonstrate that all work ended on Thursday",
        "To discourage negotiation with contractors",
        "To prove every book followed the same route",
        "To distinguish genuine savings from displaced effort"
      ],
      "answer": 3,
      "explainVi": "Hai tài liệu cho thấy lịch thay đổi và việc thực sự được tổ chức lại hay chỉ chuyển đi."
    }
  ]
});
}

{
  const exam = window.VSTEP_EXAMS_C1.find(e => e.id === "c1-04");
  exam.reading = [exam.reading].flat().concat({
  "title": "The portfolio without a client",
  "topicVi": "Đánh giá năng lực qua hồ sơ sản phẩm",
  "wordCount": 520,
  "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"c1-04-q21p1\">The first sheet in Noor's design portfolio was entirely blank except for a small line of type saying that the client had declined permission to reproduce the work. It was a peculiar opening for an application to a design cooperative. Other candidates had filled their first sheets with striking images, beautifully lit and carefully arranged. Noor had spent a year redesigning signs for a transport company. The signs were visible to anyone using its stations, but her agreement did not allow her to reproduce drawings of them in a job application. A portfolio was supposed to remove the uncertainty behind a qualification by letting the work speak. In Noor's case, speech required somebody else's permission.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"c1-04-q21p2\">The selection committee initially treated the missing work as a gap and awarded no points for it. This appeared fair because every applicant faced the same instruction to provide finished examples. A committee member who freelanced for small charities objected. Her clients had often encouraged her to show their work widely because they welcomed the publicity. A designer serving organisations with strict approval procedures might be just as experienced yet have far less to display. Applying the same instruction could therefore select partly for the terms of an applicant's previous contracts. Those terms were not among the abilities the cooperative intended to buy.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"c1-04-q21p3\">One suggestion was to give everyone a fresh design brief over the weekend. That would produce comparable material whose ownership was clear. It would also ask candidates to spend unpaid time on a project which might never lead to employment. Someone already between jobs could spend two days polishing a presentation, while a candidate covering a weekend shift might have only an evening. A fixed deadline would make the calendars identical without making the time available within them equal. Moreover, a polished solution produced alone might say little about the candidate's ability to change direction after a difficult conversation with a client.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"c1-04-q21p4\">The committee eventually invited shortlisted applicants to a short paid session. Each received a deliberately incomplete brief and could ask questions before producing a rough plan. The designers observing were instructed to record which uncertainties a candidate identified, rather than how closely the drawing resembled the observers' own preferred solution. This did not turn the exercise into a complete simulation of employment. Nobody in a short session could demonstrate how they would sustain a project through months of revision. The session did, however, create an occasion to see reasoning that a gallery of finished images tended to hide.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"c1-04-q21p5\">Noor asked who would maintain the signs after installation and what happened when a station name changed. Another applicant immediately sketched an attractive set of arrows, then revised it when told that some signs would be viewed through glass. Both responses gave the committee something specific to discuss. The blank sheet stayed in Noor's portfolio. It no longer counted as evidence of design ability, but neither did it count as evidence of inability. Its most important contribution was to make the committee ask what conditions had to be met before a person's work could become visible as evidence in the first place.</mark></p>",
  "questions": [
    {
      "qNum": 21,
      "id": "c1-04-q21i0",
      "evidenceId": "c1-04-q21p1",
      "type": "Paradox",
      "stem": "Why was public visibility of the signs insufficient for Noor?",
      "options": [
        "The signs had not yet been installed",
        "The transport company had forgotten its designer",
        "Viewing them did not grant reproduction permission",
        "The committee could not read station names"
      ],
      "answer": 2,
      "explainVi": "Có thể thấy biển ở ga nhưng hợp đồng cấm tái bản bản vẽ để xin việc."
    },
    {
      "qNum": 22,
      "id": "c1-04-q21i1",
      "evidenceId": "c1-04-q21p1",
      "type": "Implication",
      "stem": "What assumption about portfolios does Noor's case unsettle?",
      "options": [
        "Completed work can always be presented by its maker",
        "An attractive image can influence a panel",
        "Qualifications leave room for interpretation",
        "Designers work with more than one medium"
      ],
      "answer": 0,
      "explainVi": "Khả năng đưa sản phẩm ra làm bằng chứng còn phụ thuộc người khác."
    },
    {
      "qNum": 23,
      "id": "c1-04-q21i2",
      "evidenceId": "c1-04-q21p2",
      "type": "Reasoning",
      "stem": "Why mention charity clients' interest in publicity?",
      "options": [
        "To argue charity design needs fewer skills",
        "To establish that all applications are advertisements",
        "To suggest replacing the panel with former clients",
        "To show how former clients affect evidence available to candidates"
      ],
      "answer": 3,
      "explainVi": "Khách thích quảng bá khuyến khích trưng bày nên cơ hội có hồ sơ khác nhau."
    },
    {
      "qNum": 24,
      "id": "c1-04-q21i3",
      "evidenceId": "c1-04-q21p2",
      "type": "Inference",
      "stem": "What might the original scoring accidentally reward?",
      "options": [
        "The ability to negotiate every design revision",
        "Favourable disclosure terms in earlier contracts",
        "Long experience maintaining station signs",
        "Consistency in following an unfinished brief"
      ],
      "answer": 1,
      "explainVi": "Chấm sản phẩm trưng được có thể chấm cả quyền công bố, ngoài mục tiêu tuyển."
    },
    {
      "qNum": 25,
      "id": "c1-04-q21i4",
      "evidenceId": "c1-04-q21p3",
      "type": "Distinction",
      "stem": "What stays unequal under an identical weekend deadline?",
      "options": [
        "Time each candidate can devote to the task",
        "The date on which work must be submitted",
        "Ownership of the newly produced drawings",
        "The wording of the common design brief"
      ],
      "answer": 0,
      "explainVi": "Ca làm cuối tuần khiến số giờ rảnh khác nhau."
    },
    {
      "qNum": 26,
      "id": "c1-04-q21i5",
      "evidenceId": "c1-04-q21p3",
      "type": "Limitation",
      "stem": "Which ability would individual polish reveal poorly?",
      "options": [
        "Drawing a finished image independently",
        "Selecting an attractive layout",
        "Adapting after a difficult client exchange",
        "Preparing material under a deadline"
      ],
      "answer": 2,
      "explainVi": "Làm đẹp một mình không cho thấy khả năng đổi hướng sau trao đổi."
    },
    {
      "qNum": 27,
      "id": "c1-04-q21i6",
      "evidenceId": "c1-04-q21p4",
      "type": "Method",
      "stem": "What were observers asked to notice?",
      "options": [
        "Whether the drawing matched their favourite design",
        "The number of finished signs produced",
        "Whether the candidate already knew the client",
        "The gaps a candidate recognised in the brief"
      ],
      "answer": 3,
      "explainVi": "Ghi các điểm chưa rõ ứng viên nhận ra, không chấm theo mẫu ưa thích."
    },
    {
      "qNum": 28,
      "id": "c1-04-q21i7",
      "evidenceId": "c1-04-q21p4",
      "type": "Qualification",
      "stem": "What remained beyond the paid exercise's scope?",
      "options": [
        "Persistence through a lengthy revision process",
        "Initial reasoning about missing information",
        "Questions asked before sketching",
        "Reaction to an unfamiliar brief"
      ],
      "answer": 0,
      "explainVi": "Một buổi ngắn không mô phỏng nhiều tháng sửa đổi."
    },
    {
      "qNum": 29,
      "id": "c1-04-q21i8",
      "evidenceId": "c1-04-q21p5",
      "type": "Evidence",
      "stem": "What concern connects Noor's two questions?",
      "options": [
        "How to reproduce drawings for a portfolio",
        "How to keep arrows visible through glass",
        "How a design will be maintained as circumstances change",
        "How to establish ownership of a station"
      ],
      "answer": 2,
      "explainVi": "Cả bảo trì và thay tên đều liên quan vòng đời sau lắp đặt."
    },
    {
      "qNum": 30,
      "id": "c1-04-q21i9",
      "evidenceId": "c1-04-q21p5",
      "type": "Main idea",
      "stem": "What did the blank page ultimately prompt the panel to examine?",
      "options": [
        "The need to reward every missing item",
        "The superiority of portfolios over interviews",
        "The applicant's refusal to explain her work",
        "The conditions under which competence can be evidenced"
      ],
      "answer": 3,
      "explainVi": "Trang trắng gợi xét điều kiện để năng lực được thấy chứ không tự chứng minh có hay không có năng lực."
    }
  ]
});
}

{
  const exam = window.VSTEP_EXAMS_C1.find(e => e.id === "c1-04");
  exam.reading = [exam.reading].flat().concat({
  "title": "The freedom to wait",
  "topicVi": "Quyền tự chủ và chi phí chờ việc",
  "wordCount": 516,
  "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"c1-04-q31p1\">During an interview about flexible work, a freelance interpreter named Sol said that he could choose his hours. The interviewer entered a tick beside the word autonomy. A few minutes later Sol described spending an entire afternoon at a railway station, waiting for a message that would tell him whether a client still needed him that evening. He was not working in the ordinary sense: he translated no speech and sent no invoice. Yet he could not go home, accept a different booking or take his daughter swimming. The interviewer looked again at the tick. Nothing Sol had said made his first answer untrue, but his second story made it considerably less complete.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"c1-04-q31p2\">Sol received most bookings through a notice service shared by several agencies. Invitations arrived with a fee and a deadline for accepting. On busy weeks he rejected offers that involved long journeys. This was a meaningful freedom, especially compared with the fixed rota at his previous job. On quieter weeks he accepted a provisional booking even when the client would not confirm the start time until late in the day. Refusal remained possible, but the next offer might arrive after the rent was due. His legal relationship to the service had not changed between the two weeks. The practical value of being able to say no had.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"c1-04-q31p3\">A researcher proposed measuring the problem by asking workers to record all the minutes they spent waiting. Sol welcomed the attention but doubted that the total would capture what mattered. Waiting at home for an afternoon call he could answer from anywhere was compatible with cooking or reading. Waiting close enough to a particular station to be ready at ten minutes' notice was not. Two periods of equal length could leave very different parts of a life available. He suggested recording which other commitments an invitation prevented, rather than treating every unbilled minute as if it had exactly the same cost.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"c1-04-q31p4\">The agencies pointed out that clients often faced genuine uncertainty too. A meeting might end early or a visitor's train might be delayed. Requiring a final decision a day in advance could cause clients to reserve longer periods than they really needed, increasing costs and leaving interpreters idle under a different name. Sol did not dispute this. He proposed a modest fee for keeping a clearly defined interval available, with a larger fee if interpreting actually took place. The proposal did not remove uncertainty about the meeting. It made the decision to reserve another person's time carry a visible price.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"c1-04-q31p5\">Some interpreters disliked the proposal because clients might book fewer provisional hours. Others thought that exactly this reduction would release time they currently could not use. When the interviewer later wrote up the study, she included both reactions beside Sol's original tick. Flexibility was not a possession that could simply be assigned to a worker or an agency. It was also a relationship between two calendars. A useful account had to ask who could still change their plan, how late they could change it and whose other plans became impossible while the decision remained open.</mark></p>",
  "questions": [
    {
      "qNum": 31,
      "id": "c1-04-q31i0",
      "evidenceId": "c1-04-q31p1",
      "type": "Qualification",
      "stem": "How does the station episode affect Sol's initial answer?",
      "options": [
        "It proves the interviewer recorded the wrong occupation",
        "It establishes that all waiting time was paid",
        "It reveals a limit without contradicting the literal claim",
        "It shows he could never reject a booking"
      ],
      "answer": 2,
      "explainVi": "Chọn giờ có thật nhưng chờ xác nhận làm một số lựa chọn khác biến mất."
    },
    {
      "qNum": 32,
      "id": "c1-04-q31i1",
      "evidenceId": "c1-04-q31p1",
      "type": "Evidence",
      "stem": "What makes the afternoon restrictive despite no billable work?",
      "options": [
        "Several alternative activities were no longer feasible",
        "Sol translated without permission",
        "His daughter was already at the station",
        "The client had confirmed a fixed start"
      ],
      "answer": 0,
      "explainVi": "Ông không về nhà, nhận việc khác hay đưa con đi bơi được."
    },
    {
      "qNum": 33,
      "id": "c1-04-q31i2",
      "evidenceId": "c1-04-q31p2",
      "type": "Contrast",
      "stem": "What determines how valuable refusal is across the two weeks?",
      "options": [
        "A change in the legal contract",
        "A different agency acceptance deadline in every case",
        "The distance to his former workplace",
        "The prospects and timing of replacement work"
      ],
      "answer": 3,
      "explainVi": "Tuần vắng việc có thể không có đơn khác trước hạn trả tiền nhà."
    },
    {
      "qNum": 34,
      "id": "c1-04-q31i3",
      "evidenceId": "c1-04-q31p2",
      "type": "Attitude",
      "stem": "How does Sol view busy-week choice?",
      "options": [
        "As an illusion in every circumstance",
        "As a genuine advantage over his former rota",
        "As useful only for earning higher fees",
        "As a reason to abandon the notice service"
      ],
      "answer": 1,
      "explainVi": "Ông coi từ chối chuyến xa là tự do thực so với lịch cố định."
    },
    {
      "qNum": 35,
      "id": "c1-04-q31i4",
      "evidenceId": "c1-04-q31p3",
      "type": "Method",
      "stem": "What feature would a simple waiting-time total miss?",
      "options": [
        "Which activities remain compatible with waiting",
        "The total length of each interval",
        "Whether an invoice was issued",
        "The number of minutes in an afternoon"
      ],
      "answer": 0,
      "explainVi": "Chờ ở nhà vẫn nấu ăn được, chờ cạnh ga thì hạn chế hơn."
    },
    {
      "qNum": 36,
      "id": "c1-04-q31i5",
      "evidenceId": "c1-04-q31p3",
      "type": "Inference",
      "stem": "What would Sol add to a worker diary?",
      "options": [
        "Only the journeys eventually invoiced",
        "The price of every meal during a wait",
        "Commitments made impossible by a reservation",
        "A fixed cost for all unbilled minutes"
      ],
      "answer": 2,
      "explainVi": "Ông đề xuất ghi các cam kết bị ngăn trở."
    },
    {
      "qNum": 37,
      "id": "c1-04-q31i6",
      "evidenceId": "c1-04-q31p4",
      "type": "Counterargument",
      "stem": "Why might early compulsory confirmation be wasteful?",
      "options": [
        "Interpreters would necessarily refuse every booking",
        "Train delays would become more frequent",
        "The notice service could no longer quote fees",
        "Clients could reserve excessive time as a precaution"
      ],
      "answer": 3,
      "explainVi": "Khách phòng xa bằng cách giữ khung dài hơn cần thiết."
    },
    {
      "qNum": 38,
      "id": "c1-04-q31i7",
      "evidenceId": "c1-04-q31p4",
      "type": "Purpose",
      "stem": "What does the proposed availability fee change?",
      "options": [
        "Who bears an explicit cost for reserving time",
        "Whether a train reaches its destination punctually",
        "The language used at the meeting",
        "Whether clients can ever cancel"
      ],
      "answer": 0,
      "explainVi": "Phí không xóa bất định mà định giá quyết định giữ thời gian người khác."
    },
    {
      "qNum": 39,
      "id": "c1-04-q31i8",
      "evidenceId": "c1-04-q31p5",
      "type": "Contrast",
      "stem": "What outcome do the two groups evaluate differently?",
      "options": [
        "An increase in the duration of every job",
        "A universal prohibition on waiting",
        "Fewer provisional hours being booked",
        "The return of a fixed weekly rota"
      ],
      "answer": 2,
      "explainVi": "Ít giờ đặt trước là mất cơ hội với nhóm này, giải phóng thời gian với nhóm kia."
    },
    {
      "qNum": 40,
      "id": "c1-04-q31i9",
      "evidenceId": "c1-04-q31p5",
      "type": "Main idea",
      "stem": "What should an account of flexibility specify?",
      "options": [
        "Which party officially owns the notice service",
        "Whether the worker gives an affirmative survey answer",
        "How many languages a booking involves",
        "How one party's freedom to revise constrains another's calendar"
      ],
      "answer": 3,
      "explainVi": "Kết bài hỏi ai đổi lịch đến lúc nào và ai phải hy sinh kế hoạch khi chờ."
    }
  ]
});
}

{
  const exam = window.VSTEP_EXAMS_C1.find(e => e.id === "c1-04");
  const additions = [
  {
    "part": 0,
    "id": "c1-04-ext-l0",
    "title": "Peer reference",
    "lines": [
      {
        "speaker": "Coordinator",
        "en": "A reference confirms what you observed while working with the applicant. If you did not supervise her, say so. A colleague may offer valuable evidence without borrowing a manager's authority.",
        "vi": "Thư giới thiệu xác nhận điều bạn quan sát khi làm cùng ứng viên. Nếu không giám sát cô ấy hãy ghi rõ. Đồng nghiệp vẫn có chứng cứ quý mà không cần mượn thẩm quyền quản lý."
      }
    ],
    "questions": [
      {
        "qNum": 13,
        "stem": "How should a peer frame the reference?",
        "options": [
          "Obtain a managerial title before writing",
          "Describe only what supervisors have said",
          "Avoid referring to shared work",
          "State the working relationship and report direct observations"
        ],
        "answer": 3,
        "explainVi": "Giá trị đến từ quan sát trực tiếp và quan hệ được nêu minh bạch."
      }
    ]
  },
  {
    "part": 0,
    "id": "c1-04-ext-l1",
    "title": "Studio residency",
    "lines": [
      {
        "speaker": "Host",
        "en": "Rent is waived during the residency. Materials are supplied only for the public demonstration, however. A resident developing a private commission in the remaining hours should budget for that work separately.",
        "vi": "Trong kỳ lưu trú được miễn thuê chỗ. Vật liệu chỉ cấp cho buổi trình diễn công khai. Ai làm đơn hàng riêng lúc còn lại cần dự trù chi phí riêng."
      }
    ],
    "questions": [
      {
        "qNum": 14,
        "stem": "Which expense falls outside the stated support?",
        "options": [
          "Rent during the demonstration",
          "Use of the studio during residency",
          "Materials used for the public session",
          "Materials used on a private commission"
        ],
        "answer": 3,
        "explainVi": "Miễn thuê không bao gồm vật liệu cho đơn riêng."
      }
    ]
  },
  {
    "part": 0,
    "id": "c1-04-ext-l2",
    "title": "Shift exchange",
    "lines": [
      {
        "speaker": "Manager",
        "en": "A swap appears immediately on the shared calendar so that colleagues can see the request. It becomes binding only when both initials appear. A visible change with one name is an invitation, not cover you may rely on.",
        "vi": "Yêu cầu đổi ca hiện ngay trên lịch để mọi người thấy. Chỉ khi có chữ viết tắt của cả hai mới ràng buộc. Một tên nghĩa là lời mời chứ chưa có người thay chắc chắn."
      }
    ],
    "questions": [
      {
        "qNum": 15,
        "stem": "What does a single initial indicate?",
        "options": [
          "An accepted change awaiting payroll",
          "A permanent cancellation of the shift",
          "An unresolved proposal visible to colleagues",
          "An instruction issued by the manager"
        ],
        "answer": 2,
        "explainVi": "Chỉ đủ hai xác nhận mới là lịch đổi chính thức."
      }
    ]
  },
  {
    "part": 0,
    "id": "c1-04-ext-l3",
    "title": "Training credit",
    "lines": [
      {
        "speaker": "Assessor",
        "en": "Attendance at the workshop earns access to the assessment. It earns no automatic exemption from it. We have moved the assessment online, but the standard against which you demonstrate the skill remains the same.",
        "vi": "Dự lớp cho quyền vào đánh giá chứ không được miễn. Bài đánh giá chuyển lên mạng nhưng chuẩn thể hiện kỹ năng giữ nguyên."
      }
    ],
    "questions": [
      {
        "qNum": 16,
        "stem": "What has changed for workshop attendees?",
        "options": [
          "The competence threshold",
          "The need to demonstrate the skill",
          "The assessment medium",
          "The award for attendance alone"
        ],
        "answer": 2,
        "explainVi": "Chỉ hình thức chuyển trực tuyến, tiêu chuẩn và nghĩa vụ đánh giá giữ nguyên."
      }
    ]
  },
  {
    "part": 0,
    "id": "c1-04-ext-l4",
    "title": "Fee estimates",
    "lines": [
      {
        "speaker": "Agent",
        "en": "The upper figure on your estimate assumes the client requests both optional revisions. It is a ceiling for this scope, not a minimum we promise to pay. Additional work outside the brief requires a fresh agreement.",
        "vi": "Mức trên trong báo giá giả định khách yêu cầu cả hai lượt sửa tùy chọn. Đó là trần trong phạm vi này, không phải khoản tối thiểu cam kết. Việc ngoài đề bài cần thỏa thuận mới."
      }
    ],
    "questions": [
      {
        "qNum": 17,
        "stem": "When is the upper estimate applicable?",
        "options": [
          "Whenever any extra work is performed",
          "Before the client has reviewed a draft",
          "Whenever a freelancer accepts the brief",
          "When both specified revisions are requested"
        ],
        "answer": 3,
        "explainVi": "Trần tính theo hai lượt sửa tùy chọn đã ghi."
      }
    ]
  },
  {
    "part": 1,
    "id": "c1-04-ext-l5",
    "title": "A quiet Monday",
    "lines": [
      {
        "speaker": "Sam",
        "en": "Nobody sent a message during our first quiet Monday. We can tell the team they now get uninterrupted work.",
        "vi": "Không ai nhắn trong thứ Hai yên tĩnh đầu tiên. Có thể nói giờ cả nhóm làm việc không bị ngắt."
      },
      {
        "speaker": "Bea",
        "en": "I didn't send anything because I saved seven questions until Tuesday. The silence was real; the uninterrupted work is more doubtful. I spent an hour wondering which file to use.",
        "vi": "Mình không gửi vì để dành bảy câu tới thứ Ba. Yên lặng là thật nhưng làm thông suốt thì chưa chắc. Mình mất một giờ phân vân dùng tệp nào."
      },
      {
        "speaker": "Sam",
        "en": "Would keeping one help channel open defeat the point?",
        "vi": "Để mở một kênh hỗ trợ có phá mục tiêu không?"
      },
      {
        "speaker": "Bea",
        "en": "Only if everybody has to watch it. Put one person on duty and rotate the role. Their Monday will be interrupted, so don't count it as protected time in the report.",
        "vi": "Chỉ khi mọi người đều phải theo dõi. Cho một người trực luân phiên. Thứ Hai của họ bị ngắt nên đừng tính đó là thời gian được bảo vệ."
      },
      {
        "speaker": "Sam",
        "en": "Then we'll ask about blocked tasks as well as messages. A drop in one needn't mean a drop in the other.",
        "vi": "Vậy hỏi cả việc bị kẹt lẫn số tin nhắn. Một bên giảm chưa chắc bên kia giảm."
      }
    ],
    "questions": [
      {
        "qNum": 18,
        "stem": "What does Bea accept about the trial?",
        "options": [
          "All staff worked without delay",
          "Questions had become unnecessary",
          "Tuesday required less coordination",
          "The observed absence of messages was genuine"
        ],
        "answer": 3,
        "explainVi": "Cô công nhận kênh im lặng nhưng nhiều câu hỏi chỉ bị dời đi."
      },
      {
        "qNum": 19,
        "stem": "Why mention uncertainty over a file?",
        "options": [
          "To request a new messaging application",
          "To demonstrate the file was inaccessible to all",
          "To show that silence can coexist with stalled work",
          "To deny saving questions until Tuesday"
        ],
        "answer": 2,
        "explainVi": "Không nhắn nhưng mất một giờ vì chưa biết dùng tệp nào."
      },
      {
        "qNum": 20,
        "stem": "Under what condition would Bea accept a help channel?",
        "options": [
          "Every worker checks it regularly",
          "It operates only on Tuesdays",
          "It excludes all file-related questions",
          "Attention is assigned to a rotating individual"
        ],
        "answer": 3,
        "explainVi": "Nếu mọi người đều theo dõi thì mất tập trung, nên luân phiên một người."
      },
      {
        "qNum": 21,
        "stem": "Which reporting adjustment does Bea explicitly request?",
        "options": [
          "Count the seven questions as seven full hours",
          "Exclude Tuesday from all measurements",
          "Exclude the duty person's interrupted time from protected hours",
          "Treat all unanswered messages as resolved"
        ],
        "answer": 2,
        "explainVi": "Thời gian của người trực bị ngắt nên không được cộng như thời gian bảo vệ."
      }
    ]
  },
  {
    "part": 1,
    "id": "c1-04-ext-l6",
    "title": "Two badges",
    "lines": [
      {
        "speaker": "An",
        "en": "These two applicants have the same badge for spreadsheet modelling. Shall we omit that part of the interview?",
        "vi": "Hai ứng viên cùng có huy hiệu lập mô hình bảng tính. Hay bỏ phần đó trong phỏng vấn?"
      },
      {
        "speaker": "Ren",
        "en": "Read the descriptions. One earned it by completing lessons; the other submitted a model which someone tested with unfamiliar figures. The symbol looks the same size on a screen.",
        "vi": "Đọc mô tả đi. Một người hoàn thành các bài học, người kia nộp mô hình được thử bằng số liệu lạ. Trên màn hình hai biểu tượng to bằng nhau."
      },
      {
        "speaker": "An",
        "en": "So we give the second one the job?",
        "vi": "Vậy tuyển người thứ hai?"
      },
      {
        "speaker": "Ren",
        "en": "I wouldn't jump there either. We need someone who can explain a model to shop managers. The tested model tells us something about calculation, rather less about explanation.",
        "vi": "Cũng đừng vội. Mình cần người giải thích mô hình cho quản lý cửa hàng. Mô hình đã thử nói được về tính toán nhưng ít nói về giải thích."
      },
      {
        "speaker": "An",
        "en": "I'll ask both to talk through one surprising result in the same sample. They can point out an assumption they'd check before advising the manager.",
        "vi": "Mình sẽ cho cả hai giải thích một kết quả bất ngờ trong cùng mẫu và nêu giả định cần kiểm tra trước khi tư vấn."
      }
    ],
    "questions": [
      {
        "qNum": 22,
        "stem": "Why does Ren look past the badge symbol?",
        "options": [
          "Its size signals the applicant's score",
          "One badge has already expired",
          "Its award conditions differ between the applicants",
          "Both applicants studied at the same school"
        ],
        "answer": 2,
        "explainVi": "Hình tương tự nhưng căn cứ cấp khác nhau."
      },
      {
        "qNum": 23,
        "stem": "What extra evidence does the second badge supply?",
        "options": [
          "Ability to explain uncertainty to a manager",
          "Years spent operating a shop",
          "Evidence of supervising other modellers",
          "Performance of a submitted model on unfamiliar inputs"
        ],
        "answer": 3,
        "explainVi": "Mô hình đã được thử bằng số liệu mới."
      },
      {
        "qNum": 24,
        "stem": "Why resist immediately hiring the second applicant?",
        "options": [
          "The role includes a skill not established by that evidence",
          "The tested calculations had failed",
          "Completing lessons is always stronger evidence",
          "The manager prefers larger badges"
        ],
        "answer": 0,
        "explainVi": "Cần giải thích cho quản lý, chưa được chứng minh bởi mô hình tính đúng."
      },
      {
        "qNum": 25,
        "stem": "What is the common sample intended to elicit?",
        "options": [
          "Recall of the badge provider's lessons",
          "A comparison of interview salaries",
          "A model produced without any assumptions",
          "Reasoning and communication about a result"
        ],
        "answer": 3,
        "explainVi": "Ứng viên phải trình bày kết quả bất ngờ và giả định cần kiểm tra."
      }
    ]
  },
  {
    "part": 2,
    "id": "c1-04-ext-l7",
    "title": "The invisible apprenticeship",
    "lines": [
      {
        "speaker": "Speaker",
        "en": "A theatre company advertised its apprenticeship to people without formal qualifications. Applications arrived mostly from graduates. The director thought the wording must still sound too academic. We read it aloud to a group of school leavers. They understood it perfectly. Their question was how to attend an unpaid try-out on three afternoons while keeping their current jobs. Removing a qualification from an advert had removed one condition, but the timetable had quietly introduced another. We changed to a single paid session, offered at two times, and sent candidates a scene to read in advance. Someone complained that advance material let candidates rehearse. It certainly did. The work involved rehearsing, listening to direction and trying again; surprising someone with an unseen script was a poor test of that sequence. At the session, what interested us was how an applicant changed a reading after a suggestion. We still could not tell from one afternoon how that person would manage a whole production. We therefore described the session as evidence for a further conversation. The most significant result was not a sudden disappearance of graduates but the fact that people with quite different working histories now reached the stage at which we could hear them.",
        "vi": "Nhà hát tuyển học nghề mở cho người không bằng cấp nhưng hồ sơ chủ yếu từ cử nhân. Giám đốc nghĩ lời văn quá học thuật. Người mới rời trường đọc hiểu hoàn toàn; họ thắc mắc làm sao thử việc không công ba buổi chiều mà vẫn giữ việc hiện tại. Bỏ điều kiện bằng cấp nhưng lịch lại đặt điều kiện khác. Chúng tôi đổi thành một buổi có trả công, hai giờ lựa chọn, gửi cảnh trước để đọc. Có người phàn nàn ứng viên tập trước được. Đúng, vì công việc là tập, nghe chỉ đạo rồi thử lại; đưa kịch bản bất ngờ không đo đúng chuỗi đó. Chúng tôi xem cách họ đổi lối đọc sau góp ý. Một buổi không cho biết họ làm cả vở thế nào nên chỉ là bằng chứng cho trao đổi tiếp. Thành công là người có lịch sử nghề khác nhau đã tới được vòng thể hiện chứ không phải cử nhân bỗng biến mất."
      }
    ],
    "questions": [
      {
        "qNum": 26,
        "stem": "What explanation did the school leavers challenge?",
        "options": [
          "The try-out lacked any attendance requirement",
          "Applicants needed to bring a prepared scene",
          "Academic language was keeping them from applying",
          "The company had stopped hiring graduates"
        ],
        "answer": 2,
        "explainVi": "Các em hiểu lời văn; trở ngại là ba buổi không công."
      },
      {
        "qNum": 27,
        "stem": "Which condition had replaced an explicit qualification in practice?",
        "options": [
          "Fluency in a second language",
          "Prior employment in a theatre",
          "Availability for unpaid weekday sessions",
          "Ownership of a printed script"
        ],
        "answer": 2,
        "explainVi": "Muốn tham gia phải có khả năng nghỉ việc để thử."
      },
      {
        "qNum": 28,
        "stem": "Why defend giving applicants the scene beforehand?",
        "options": [
          "Preparation and revision are part of the actual work",
          "It ensures all readings sound alike",
          "It removes the need for direction",
          "It predicts performance through an entire production"
        ],
        "answer": 0,
        "explainVi": "Công việc bao gồm tập trước, nghe chỉ dẫn rồi điều chỉnh."
      },
      {
        "qNum": 29,
        "stem": "Which behaviour particularly interested the observers?",
        "options": [
          "Reading without any rehearsal",
          "Completing the scene faster than graduates",
          "Memorising the director's biography",
          "A changed reading in response to a suggestion"
        ],
        "answer": 3,
        "explainVi": "Họ muốn thấy phản ứng với góp ý."
      },
      {
        "qNum": 30,
        "stem": "How does the speaker define the trial's most important result?",
        "options": [
          "Graduates stopped submitting applications",
          "One session settled every hiring decision",
          "The scene became easier to perform",
          "A broader range of people reached assessment"
        ],
        "answer": 3,
        "explainVi": "Đa dạng lịch sử công việc xuất hiện ở vòng đánh giá mới là kết quả."
      }
    ]
  },
  {
    "part": 2,
    "id": "c1-04-ext-l8",
    "title": "Charging for the first hour",
    "lines": [
      {
        "speaker": "Consultant",
        "en": "When I began independent work, I charged only for the hours spent drawing. A client would call to describe a room, and I would sketch a possible layout before sending a price. Some people took the sketch to another designer. I was annoyed until a friend asked what I had actually promised. My website called the first conversation free, and offered a rough idea of what could be done. A sketch was exactly what a reasonable client might understand by a rough idea. I changed the offer. A short conversation about scope remains free; a measured layout now has a stated fee, which I deduct from the full commission if it goes ahead. I expected fewer enquiries. What surprised me was that some clients welcomed the chance to pay for the layout and stop there. They wanted advice they could act on themselves, not a long engagement. Counting them as failed conversions would make the new service look worse precisely when it met their needs. I still count full commissions because they pay most of my bills, but I record a purchased layout as a completed service in its own right. Pricing the first hour changed what I could see in the last column of my accounts.",
        "vi": "Mới làm độc lập tôi chỉ tính giờ vẽ. Khách mô tả phòng, tôi phác sơ đồ rồi báo giá. Có người đem phác thảo tới người khác. Bạn hỏi tôi đã hứa gì: trang web nói trao đổi đầu miễn phí và đưa ý tưởng sơ bộ. Khách hiểu phác thảo là ý tưởng cũng hợp lý. Tôi sửa dịch vụ: trao đổi phạm vi ngắn vẫn miễn phí, sơ đồ có đo tính phí rõ rồi trừ khoản đó nếu ký hợp đồng toàn bộ. Tôi đoán ít người hỏi hơn nhưng bất ngờ là có khách thích trả tiền sơ đồ rồi dừng. Họ muốn tư vấn để tự làm, không cần thuê dài hạn. Nếu tính là không chuyển đổi thì dịch vụ trông tệ dù đáp ứng nhu cầu. Tôi vẫn đếm hợp đồng trọn gói vì thu nhập chính, nhưng ghi sơ đồ đã mua là một dịch vụ hoàn tất riêng. Định giá giờ đầu làm rõ điều nhìn thấy trong sổ cuối kỳ."
      }
    ],
    "questions": [
      {
        "qNum": 31,
        "stem": "What did the friend help the consultant recognise?",
        "options": [
          "The original wording reasonably encouraged clients' interpretation",
          "The sketches had no value to other designers",
          "The clients had broken a stated condition",
          "The website promised a measured layout every time"
        ],
        "answer": 0,
        "explainVi": "Lời hứa ý tưởng sơ bộ miễn phí có thể được hiểu là phác thảo."
      },
      {
        "qNum": 32,
        "stem": "What remains free in the revised offer?",
        "options": [
          "A measured room layout",
          "A drawing accepted by another designer",
          "A brief discussion defining the job",
          "The first full commission"
        ],
        "answer": 2,
        "explainVi": "Chỉ trao đổi ngắn về phạm vi miễn phí."
      },
      {
        "qNum": 33,
        "stem": "What happens to the layout fee if a full job follows?",
        "options": [
          "It is charged a second time",
          "It is credited against the commission",
          "It becomes a refundable deposit for materials",
          "It is transferred to another designer"
        ],
        "answer": 1,
        "explainVi": "Người nói trừ tiền sơ đồ vào phí toàn bộ."
      },
      {
        "qNum": 34,
        "stem": "Which clients exposed a weakness in conversion-only reporting?",
        "options": [
          "Those cancelling before discussing a room",
          "Those demanding a free full commission",
          "Those returning for repeated drawing corrections",
          "Those satisfied with a standalone paid layout"
        ],
        "answer": 3,
        "explainVi": "Họ nhận đúng dịch vụ cần nhưng bị ghi như thất bại nếu chỉ đo chuyển đổi."
      },
      {
        "qNum": 35,
        "stem": "Why retain the full-commission count?",
        "options": [
          "It identifies everyone who liked the free conversation",
          "It makes the separate layout count unnecessary",
          "It still describes an important income stream",
          "It predicts the number of new enquiries precisely"
        ],
        "answer": 2,
        "explainVi": "Hợp đồng đầy đủ vẫn trả phần lớn chi phí nên số liệu có giá trị riêng."
      }
    ]
  }
];
  for (const {part,...rec} of additions) exam.listening[part].recordings.push(rec);
  exam.listening.forEach((p,i)=>{p.partLabel=["Part 1 • Thông báo","Part 2 • Hội thoại","Part 3 • Bài nói"][i];});
}

{
  const exam = window.VSTEP_EXAMS_C1.find(e => e.id === "c1-05");
  exam.reading = [exam.reading].flat().concat({
  "title": "The doorway in the inventory",
  "topicVi": "Bảo tồn phố chợ và quyền sử dụng không gian",
  "wordCount": 532,
  "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"c1-05-q11p1\">The conservation inventory of Little Loom Street described a row of narrow shopfronts whose painted doors had survived several changes of trade. Every door was photographed straight on, numbered and measured. The resulting catalogue made it possible to specify exactly what a contractor should repair. A fruit seller studying the photographs asked why none showed a doorway at six in the morning. At that hour a door was rarely an upright rectangle of painted timber. It was a place where crates could stand briefly out of the rain while someone unlocked the next shop. The catalogue recorded the object with admirable care while missing an arrangement in which the object took part.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"c1-05-q11p2\">The distinction became important when an investor offered to restore the street. The proposal retained every door and replaced the uneven paving with smooth stone. Under the new management rules, however, goods would have to pass directly from delivery vehicles into shops. Nothing could be left in a doorway. The investor explained that clear entrances would improve access and make the street look less cluttered. A wheelchair user who often had to enter the road to pass a stack of crates supported the rule. The fruit seller agreed that leaving crates in the walking route was unacceptable. What he questioned was whether every temporary use of a doorway amounted to the same obstruction.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"c1-05-q11p3\">At a public meeting an architect projected two plans. On one, the street appeared as a series of boundaries separating private shops from public pavement. On the other, arrows showed movements during a delivery: one worker carried a crate, another opened a shutter and a third moved an empty trolley back towards the vehicle. A narrow recess could keep a crate clear of the pavement for a minute while those movements took place. Removing that minute of flexibility might leave the trolley waiting in the walking route for considerably longer. The second plan did not invalidate the first. It showed why a boundary drawn in space could be difficult to enforce sensibly without also asking about time.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"c1-05-q11p4\">The traders proposed trying marked recesses for a month. Only doorways deep enough to keep goods completely clear of the agreed walking width would qualify. A resident asked who would decide when a minute had turned into storage. There was no obvious answer, and the investor was reluctant to employ someone merely to time deliveries. Two traders offered to record blocked passages themselves, but the wheelchair user asked that people using the pavement also be able to report difficulties. A tidy record kept by those benefiting from the arrangement might otherwise omit the occasions when someone had quietly turned back.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"c1-05-q11p5\">By the end of the trial, two recesses remained in use and a third was withdrawn because deliveries regularly overlapped there. The restoration drawings continued to show identical rectangles around all three doors. The management agreement, in contrast, treated them differently. For the fruit seller this was an important kind of accuracy. The heritage of the street included a physical rhythm of similar doors, but the working relationships around each door were neither identical nor fixed. Preserving one did not have to mean pretending that the other had never changed.</mark></p>",
  "questions": [
    {
      "qNum": 11,
      "id": "c1-05-q11i0",
      "evidenceId": "c1-05-q11p1",
      "type": "Limitation",
      "stem": "What did the catalogue make hard to see?",
      "options": [
        "The dimensions required for a physical repair",
        "The variation in door paint",
        "How a doorway supported a sequence of shared tasks",
        "Which shops had numbered entrances"
      ],
      "answer": 2,
      "explainVi": "Ảnh chính diện ghi vật thể nhưng bỏ cách nó tham gia giao hàng lúc sáng."
    },
    {
      "qNum": 12,
      "id": "c1-05-q11i1",
      "evidenceId": "c1-05-q11p1",
      "type": "Purpose",
      "stem": "Why ask for a photograph at six in the morning?",
      "options": [
        "To reveal use concealed by a static architectural view",
        "To show a different shade of paint in sunlight",
        "To identify the contractor who numbered the door",
        "To establish the oldest surviving shop trade"
      ],
      "answer": 0,
      "explainVi": "Sáu giờ là lúc cửa dùng làm chỗ chuyển tiếp cho thùng hàng."
    },
    {
      "qNum": 13,
      "id": "c1-05-q11i2",
      "evidenceId": "c1-05-q11p2",
      "type": "Contrast",
      "stem": "What did the investor's plan combine?",
      "options": [
        "Removal of doors with repair of the paving",
        "Continued storage with narrower pedestrian access",
        "A change of traders without management rules",
        "Physical retention with a change in permitted use"
      ],
      "answer": 3,
      "explainVi": "Giữ mọi cửa nhưng cấm để hàng ở ngưỡng cửa."
    },
    {
      "qNum": 14,
      "id": "c1-05-q11i3",
      "evidenceId": "c1-05-q11p2",
      "type": "Attitude",
      "stem": "What common ground did the fruit seller acknowledge?",
      "options": [
        "No doorway could ever hold a crate",
        "Crates should not block the walking route",
        "A smoother street necessarily needed more storage",
        "Every delivery should occur before dawn"
      ],
      "answer": 1,
      "explainVi": "Ông đồng ý không được chặn lối, chỉ phản đối đánh đồng mọi sử dụng tạm."
    },
    {
      "qNum": 15,
      "id": "c1-05-q11i4",
      "evidenceId": "c1-05-q11p3",
      "type": "Function",
      "stem": "What do the arrows add to the boundary plan?",
      "options": [
        "The timing and coordination of deliveries",
        "Evidence that property boundaries are inaccurate",
        "A proposed change of ownership",
        "The market value of empty trolleys"
      ],
      "answer": 0,
      "explainVi": "Mũi tên thể hiện chuỗi thao tác khiến thời gian trở nên quan trọng."
    },
    {
      "qNum": 16,
      "id": "c1-05-q11i5",
      "evidenceId": "c1-05-q11p3",
      "type": "Inference",
      "stem": "How could banning a brief pause worsen access?",
      "options": [
        "Workers might have to repaint the recess",
        "Drivers would necessarily use larger vehicles",
        "A trolley might occupy the route for longer",
        "Shops would close their shutters permanently"
      ],
      "answer": 2,
      "explainVi": "Không có chỗ tạm đặt thùng, xe đẩy có thể phải chờ lâu trên lối đi."
    },
    {
      "qNum": 17,
      "id": "c1-05-q11i6",
      "evidenceId": "c1-05-q11p4",
      "type": "Condition",
      "stem": "Which doorway could qualify for the trial?",
      "options": [
        "Any entrance older than the paving",
        "Only the doorway of an owner-occupied shop",
        "One beside the busiest delivery vehicle",
        "One that preserves the full agreed clear walking width"
      ],
      "answer": 3,
      "explainVi": "Hốc phải đủ sâu để hàng hoàn toàn ngoài bề rộng lối đã thống nhất."
    },
    {
      "qNum": 18,
      "id": "c1-05-q11i7",
      "evidenceId": "c1-05-q11p4",
      "type": "Evidence",
      "stem": "Why include pavement users' reports?",
      "options": [
        "Traders might not witness someone abandoning a passage",
        "Pedestrians could establish ownership of a recess",
        "They would necessarily prefer a complete ban",
        "Traders were unable to record delivery times"
      ],
      "answer": 0,
      "explainVi": "Người bị cản có thể lặng lẽ quay đi mà người hưởng lợi không biết."
    },
    {
      "qNum": 19,
      "id": "c1-05-q11i8",
      "evidenceId": "c1-05-q11p5",
      "type": "Detail",
      "stem": "Why did one recess lose permission?",
      "options": [
        "Its painted door had been replaced",
        "Its owner refused to pay for a timer",
        "Deliveries there frequently coincided",
        "It lacked an inventory photograph"
      ],
      "answer": 2,
      "explainVi": "Giao hàng thường chồng thời điểm nên thu hồi một hốc."
    },
    {
      "qNum": 20,
      "id": "c1-05-q11i9",
      "evidenceId": "c1-05-q11p5",
      "type": "Main idea",
      "stem": "What does the final difference between drawings and agreement illustrate?",
      "options": [
        "An inventory should decide every social use",
        "Changing one rule destroys physical heritage",
        "Accurate management requires identical restrictions",
        "Similar fabric can require locally different management"
      ],
      "answer": 3,
      "explainVi": "Hình thức kiến trúc tương tự nhưng quan hệ sử dụng khác nhau và có thể đổi."
    }
  ]
});
}

{
  const exam = window.VSTEP_EXAMS_C1.find(e => e.id === "c1-05");
  exam.reading = [exam.reading].flat().concat({
  "title": "A skyline drawn from the wrong window",
  "topicVi": "Góc nhìn và chứng cứ trong quy hoạch",
  "wordCount": 516,
  "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"c1-05-q21p1\">When the city of Darnley commissioned a drawing of its proposed railway hotel, the architect chose a view across the river. The old clock tower stood to the left of the hotel, with a generous strip of sky between them. The drawing was technically exact. Every corner of the hotel had been calculated from the plans and every line of the clock tower checked against a survey. Nevertheless, an objection arrived from a woman who sold newspapers on Bridge Road. From her kiosk the two buildings would overlap, leaving the clock face barely visible. The architect's drawing had answered the question it was constructed to answer. The disagreement concerned who had chosen that question.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"c1-05-q21p2\">At a public exhibition the architects placed their drawing beside a photograph taken from the kiosk. Some visitors immediately accused them of understating the impact of the hotel. The architects replied that the river path was used by hundreds of walkers and that its view deserved consideration. Both statements could be true. The view from a kiosk was not more authentic merely because it was less flattering to the developer. Nor could the popularity of the river path settle the issue by itself. A walker who lost sight of the clock for ten seconds could recover it by moving a few metres. A worker who relied on its face to mark the passing hours could not move her counter each morning.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"c1-05-q21p3\">One councillor suggested taking photographs at regular intervals along every public street and averaging the proportion of visible tower. That would make the choice of camera positions less dependent on personal preference. Yet it would introduce another preference, this time for whatever could be expressed by a proportion. A short stretch outside a school might matter because children assembled there at a particular hour. A long service road with no pavement could contribute many photographs while representing few occasions on which anyone actually looked up. The spacing of the cameras would be even; the meaning of what they recorded would not.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"c1-05-q21p4\">Rather than choose a single decisive view, the planning team invited people to describe activities in which the tower played a part. They received accounts of meeting friends, navigating from the station and checking the time while working. These accounts did not give residents a right to prevent any change visible from their windows. They did give the architects several distinct problems to solve. Moving the upper storeys of the hotel backwards preserved the clock from the kiosk, while changing the entrance canopy opened a sightline from the station. The view from the river scarcely changed under either revision.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"c1-05-q21p5\">The approved plan included the revised images and a note identifying the positions from which they had been made. Years later someone might reasonably prefer a different skyline. The note would not compel agreement with the decision, but it would make disagreement more precise. Instead of arguing that one drawing was true and another false, a reader could ask which experiences had counted, which had been left outside the frame and whether the reasons given for that boundary were still persuasive.</mark></p>",
  "questions": [
    {
      "qNum": 21,
      "id": "c1-05-q21i0",
      "evidenceId": "c1-05-q21p1",
      "type": "Implication",
      "stem": "How could the accurate drawing still be challenged?",
      "options": [
        "The hotel corners had been estimated inaccurately",
        "The clock tower survey predated the proposal",
        "Its chosen viewpoint excluded a relevant experience",
        "The kiosk owner disputed the size of the clock"
      ],
      "answer": 2,
      "explainVi": "Phối cảnh chính xác tại vị trí đã chọn nhưng bỏ qua góc nhìn từ quầy báo."
    },
    {
      "qNum": 22,
      "id": "c1-05-q21i1",
      "evidenceId": "c1-05-q21p1",
      "type": "Reference",
      "stem": "What does “that question” most nearly refer to?",
      "options": [
        "How the buildings would relate from one particular position",
        "Whether the hotel was structurally safe",
        "Who would lease the new hotel",
        "How often the clock required repairs"
      ],
      "answer": 0,
      "explainVi": "Câu hỏi mà bản vẽ trả lời là quan hệ giữa hai công trình từ một điểm nhìn nhất định."
    },
    {
      "qNum": 23,
      "id": "c1-05-q21i2",
      "evidenceId": "c1-05-q21p2",
      "type": "Qualification",
      "stem": "What does the author decline to assume about the kiosk view?",
      "options": [
        "That its clock face would be partly blocked",
        "That the newspaper seller works at a fixed site",
        "That the river path has many users",
        "That an unfavourable view is intrinsically more authentic"
      ],
      "answer": 3,
      "explainVi": "Tác giả bác bỏ suy luận cứ bất lợi cho chủ đầu tư thì chân thực hơn."
    },
    {
      "qNum": 24,
      "id": "c1-05-q21i3",
      "evidenceId": "c1-05-q21p2",
      "type": "Contrast",
      "stem": "Why distinguish a walker from the kiosk worker?",
      "options": [
        "Their opinions of hotel design are identical",
        "Their ability to recover the view differs",
        "One can measure buildings more accurately",
        "One uses the clock only once a year"
      ],
      "answer": 1,
      "explainVi": "Người đi bộ đổi vị trí được, người bán báo không dời quầy mỗi sáng."
    },
    {
      "qNum": 25,
      "id": "c1-05-q21i4",
      "evidenceId": "c1-05-q21p3",
      "type": "Method",
      "stem": "What advantage did regularly spaced photographs promise?",
      "options": [
        "Less discretionary selection of camera locations",
        "Equal importance for every affected activity",
        "A guaranteed view from each private window",
        "A reliable count of passing children"
      ],
      "answer": 0,
      "explainVi": "Khoảng cách đều giảm tùy ý lựa chỗ chụp nhưng không làm ý nghĩa các vị trí bằng nhau."
    },
    {
      "qNum": 26,
      "id": "c1-05-q21i5",
      "evidenceId": "c1-05-q21p3",
      "type": "Reasoning",
      "stem": "What does the service-road example expose?",
      "options": [
        "A photograph always understates tower height",
        "The proposed hotel would close the school",
        "Spatial coverage can overrepresent places rarely experienced",
        "Every long street needs an additional pavement"
      ],
      "answer": 2,
      "explainVi": "Đường dài có nhiều ảnh nhưng ít người ngước nhìn, gây lệch kết quả."
    },
    {
      "qNum": 27,
      "id": "c1-05-q21i6",
      "evidenceId": "c1-05-q21p4",
      "type": "Scope",
      "stem": "What did residents' accounts provide?",
      "options": [
        "An absolute veto over visible changes",
        "An instruction to preserve the original hotel",
        "A numerical ranking of all city streets",
        "Specific uses against which revisions could be considered"
      ],
      "answer": 3,
      "explainVi": "Lời kể xác định các vấn đề thiết kế cụ thể chứ không trao quyền phủ quyết."
    },
    {
      "qNum": 28,
      "id": "c1-05-q21i7",
      "evidenceId": "c1-05-q21p4",
      "type": "Detail",
      "stem": "Which revision addressed orientation from the station?",
      "options": [
        "Changing the entrance canopy",
        "Moving the tower clock",
        "Setting the upper storeys back",
        "Relocating the newspaper kiosk"
      ],
      "answer": 0,
      "explainVi": "Đổi mái che mở đường nhìn từ ga, còn lùi tầng trên giúp quầy báo."
    },
    {
      "qNum": 29,
      "id": "c1-05-q21i8",
      "evidenceId": "c1-05-q21p5",
      "type": "Purpose",
      "stem": "Why identify image positions in the approved plan?",
      "options": [
        "To stop future objections about the skyline",
        "To establish that no alternative view exists",
        "To make the basis of the decision open to later scrutiny",
        "To ensure the hotel can never be altered"
      ],
      "answer": 2,
      "explainVi": "Ghi vị trí giúp truy xét góc nhìn nào được tính khi quyết định."
    },
    {
      "qNum": 30,
      "id": "c1-05-q21i9",
      "evidenceId": "c1-05-q21p5",
      "type": "Main idea",
      "stem": "Which question best captures the author's conclusion?",
      "options": [
        "Which photograph contains the most sky?",
        "How can disagreement over heritage be eliminated?",
        "How can private views replace every public survey?",
        "Whose experience does a representation include and why?"
      ],
      "answer": 3,
      "explainVi": "Kết bài hướng tới phạm vi đại diện và lý do lựa chọn thay vì chỉ phán ảnh đúng hay sai."
    }
  ]
});
}

{
  const exam = window.VSTEP_EXAMS_C1.find(e => e.id === "c1-05");
  exam.reading = [exam.reading].flat().concat({
  "title": "A lease for the smell of bread",
  "topicVi": "Nghề thủ công và bảo tồn công năng",
  "wordCount": 536,
  "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"c1-05-q31p1\">The lease on a bakery in the old harbour district contained an unusual condition: its next tenant had to retain the brick oven. A property brochure celebrated the condition as a guarantee that the character of the street would survive. Yet the first prospective tenant was a clothing retailer who intended to display scarves inside the cold oven. Nothing in the proposed lease prevented this. The agent had protected an object capable of making bread, while leaving open the question of whether anyone would have the means or the permission to bake in it. The difference became apparent only when two competing bids arrived for the same premises.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"c1-05-q31p2\">The retailer offered a higher rent and promised to restore the faded lettering above the door. A group of bakers offered less money but proposed using the oven each morning and selling loaves through the original window. A resident who had long campaigned for conservation favoured the retailer. Her bedroom shared a wall with the bakery, and she remembered how deliveries before dawn made the glass in her cabinet shake. Another resident supported the bakers because the window gave the street an ordinary morning errand at a time when most ground-floor premises opened only for afternoon visitors. Their disagreement could not be reduced to one person valuing history and the other wishing to erase it.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"c1-05-q31p3\">At a hearing, the bakers played a recording of customers chatting outside their present shop. It was meant to demonstrate the neighbourly life their business might bring. A committee member asked when the recording had been made. It turned out to be a Saturday festival, when extra customers had queued and a musician had played nearby. The sound was genuine, but the occasion was exceptional. Equally, an account of a single night of particularly noisy deliveries did not establish what every ordinary morning would be like. The committee asked for evidence from several unremarkable days, a request which neither side had thought to include in its carefully prepared presentation.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"c1-05-q31p4\">Those visits produced a practical revision. The bakers could use a smaller vehicle and deliver flour after breakfast twice a week, provided they could store more of it inside. Space for storage would reduce the number of café tables in their plan. Fewer tables meant less income, and their original rent offer was no longer feasible. The landlord now faced a choice hidden by the initial competition. Demanding an active bakery while insisting on the highest possible rent and the quietest possible delivery schedule might amount to demanding three things no single tenant could provide together.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"c1-05-q31p5\">The signed agreement required the oven to remain usable, specified delivery hours and allowed a lower rent for the first two years. After that period the parties would review sales and complaints together. The arrangement guaranteed neither a permanent business nor universal satisfaction. It did, however, identify which risks each party had agreed to carry. Preserving the smell of bread, the resident by the window observed, had proved considerably harder than preserving the spelling of the word bakery. One could be retained on a sign by a painter working alone; the other depended on an agreement among people who wanted quite different things from the same small building.</mark></p>",
  "questions": [
    {
      "qNum": 31,
      "id": "c1-05-q31i0",
      "evidenceId": "c1-05-q31p1",
      "type": "Distinction",
      "stem": "What did the original lease secure most directly?",
      "options": [
        "Continued daily baking",
        "Affordable terms for an artisan tenant",
        "Retention of a physical feature",
        "A limit on the sale of clothing"
      ],
      "answer": 2,
      "explainVi": "Điều khoản chỉ buộc giữ lò gạch, không buộc sử dụng hoặc bảo đảm điều kiện vận hành."
    },
    {
      "qNum": 32,
      "id": "c1-05-q31i1",
      "evidenceId": "c1-05-q31p1",
      "type": "Function",
      "stem": "What does the proposed scarf display illustrate?",
      "options": [
        "An unexpected use compatible with the stated condition",
        "An attempt to conceal unlawful building work",
        "A cheaper way of producing loaves",
        "A conflict between the retailer and the agent over lettering"
      ],
      "answer": 0,
      "explainVi": "Trưng khăn trong lò nguội vẫn đáp ứng điều kiện giữ lò."
    },
    {
      "qNum": 33,
      "id": "c1-05-q31i2",
      "evidenceId": "c1-05-q31p2",
      "type": "Perspective",
      "stem": "Why might a conservation campaigner support the retailer?",
      "options": [
        "She wanted the old lettering removed",
        "She believed the oven could never work",
        "She objected to every morning shop",
        "She valued relief from a remembered nuisance"
      ],
      "answer": 3,
      "explainVi": "Bà từng chịu rung do giao hàng sớm nên ưu tiên công năng yên tĩnh."
    },
    {
      "qNum": 34,
      "id": "c1-05-q31i3",
      "evidenceId": "c1-05-q31p2",
      "type": "Inference",
      "stem": "What value did the other resident attach to the service window?",
      "options": [
        "It guaranteed cheaper bread than elsewhere",
        "It could restore a routine reason for local people to use the street",
        "It would prevent all afternoon tourism",
        "It would shield bedrooms from deliveries"
      ],
      "answer": 1,
      "explainVi": "Mua bánh sáng là sinh hoạt thường ngày trong phố thiên về khách chiều."
    },
    {
      "qNum": 35,
      "id": "c1-05-q31i4",
      "evidenceId": "c1-05-q31p3",
      "type": "Evidence",
      "stem": "Why question the date of the recording?",
      "options": [
        "Its context might limit what it predicts about normal trade",
        "The sound quality depended solely on the month",
        "The bakers claimed the musician worked for them",
        "Only weekday recordings could legally be submitted"
      ],
      "answer": 0,
      "explainVi": "Lễ hội thứ Bảy là hoàn cảnh đặc biệt, âm thanh thật chưa đại diện ngày thường."
    },
    {
      "qNum": 36,
      "id": "c1-05-q31i5",
      "evidenceId": "c1-05-q31p3",
      "type": "Reasoning",
      "stem": "Why also mention an unusually noisy delivery night?",
      "options": [
        "To prove residents deliberately exaggerated",
        "To argue noise was more common than queues",
        "To apply the same evidential standard to the opposing concern",
        "To demand that both recordings be deleted"
      ],
      "answer": 2,
      "explainVi": "Cả bằng chứng thuận lẫn nghịch đều cần xem tính điển hình."
    },
    {
      "qNum": 37,
      "id": "c1-05-q31i6",
      "evidenceId": "c1-05-q31p4",
      "type": "Sequence",
      "stem": "How did limiting delivery times affect the rent offer?",
      "options": [
        "It required buying the retailer's scarves",
        "Later deliveries made lettering repairs impossible",
        "The smaller vehicle needed more café seats",
        "Extra storage displaced revenue-producing tables"
      ],
      "answer": 3,
      "explainVi": "Trữ bột nhiều hơn chiếm chỗ bàn, giảm thu và mức thuê chịu được."
    },
    {
      "qNum": 38,
      "id": "c1-05-q31i7",
      "evidenceId": "c1-05-q31p4",
      "type": "Implication",
      "stem": "What did the revised bid expose?",
      "options": [
        "The landlord's preferred conditions might be jointly infeasible",
        "The higher bidder secretly intended to bake",
        "A low rent always prevents disturbance",
        "The oven itself had no remaining historical value"
      ],
      "answer": 0,
      "explainVi": "Thuê cao, làm bánh thật và giao êm nhất có thể xung đột cùng lúc."
    },
    {
      "qNum": 39,
      "id": "c1-05-q31i8",
      "evidenceId": "c1-05-q31p5",
      "type": "Detail",
      "stem": "What would inform the review after two years?",
      "options": [
        "Only the cost of repainting the sign",
        "The volume of festival recordings",
        "Trading results and reported disturbances",
        "The retailer's original opening hours"
      ],
      "answer": 2,
      "explainVi": "Hai bên xem doanh số và khiếu nại cùng nhau."
    },
    {
      "qNum": 40,
      "id": "c1-05-q31i9",
      "evidenceId": "c1-05-q31p5",
      "type": "Interpretation",
      "stem": "What does the contrast between smell and spelling convey?",
      "options": [
        "A sign matters more to residents than the shop",
        "Authentic heritage requires exact repetition of old noise",
        "A painter is best placed to negotiate the lease",
        "Sustaining a practice requires continuing social arrangements"
      ],
      "answer": 3,
      "explainVi": "Chữ trên biển dễ giữ bằng thao tác vật chất, hoạt động sống cần thỏa thuận giữa nhiều bên."
    }
  ]
});
}

{
  const exam = window.VSTEP_EXAMS_C1.find(e => e.id === "c1-05");
  const additions = [
  {
    "part": 0,
    "id": "c1-05-ext-l0",
    "title": "Map cabinet",
    "lines": [
      {
        "speaker": "Archivist",
        "en": "The red outlines on the canal map indicate buildings the surveyor entered personally. An unoutlined building may still have been standing. Please resist the temptation to turn missing inspection evidence into evidence of demolition.",
        "vi": "Viền đỏ trên bản đồ kênh đánh dấu nhà khảo sát viên đã vào. Nhà không viền có thể vẫn tồn tại. Xin đừng coi thiếu bằng chứng kiểm tra là bằng chứng phá dỡ."
      }
    ],
    "questions": [
      {
        "qNum": 13,
        "stem": "What does the absence of a red outline establish?",
        "options": [
          "The building had definitely been demolished",
          "Its owner refused every visitor",
          "It was built after the survey",
          "No personal inspection is indicated"
        ],
        "answer": 3,
        "explainVi": "Viền mã hóa việc đã vào kiểm tra; thiếu viền không xác định số phận công trình."
      }
    ]
  },
  {
    "part": 0,
    "id": "c1-05-ext-l1",
    "title": "Translation trial",
    "lines": [
      {
        "speaker": "Guide",
        "en": "During today's trial the English guide uses the old harbour names, with modern equivalents in the booklet. Listeners are testing whether the historic names are intelligible in context. Supplying the modern name aloud before each clip would answer the question for them.",
        "vi": "Buổi thử hôm nay dùng tên cảng cũ trong thuyết minh tiếng Anh, tên nay ở sổ tay. Ta thử người nghe có hiểu tên cũ theo ngữ cảnh không. Đọc tên mới trước mỗi đoạn sẽ cho sẵn đáp án."
      }
    ],
    "questions": [
      {
        "qNum": 14,
        "stem": "Why withhold the spoken modern names before the clips?",
        "options": [
          "They are absent from the booklet",
          "The tour forbids contemporary terminology",
          "They have not been translated",
          "They would compromise the interpretation test"
        ],
        "answer": 3,
        "explainVi": "Nêu trước tên tương đương làm mất phép thử tự hiểu từ ngữ cảnh."
      }
    ]
  },
  {
    "part": 0,
    "id": "c1-05-ext-l2",
    "title": "Courtyard survey",
    "lines": [
      {
        "speaker": "Secretary",
        "en": "You may respond as a resident or as a business, and some of you qualify as both. Submit one form indicating both roles. We want to recognise overlapping interests without treating one person's judgement as two independent votes.",
        "vi": "Có thể phản hồi với tư cách cư dân hoặc doanh nghiệp, có người thuộc cả hai. Hãy nộp một phiếu ghi cả hai vai trò. Chúng tôi ghi nhận lợi ích giao nhau mà không tính ý kiến một người thành hai lá phiếu độc lập."
      }
    ],
    "questions": [
      {
        "qNum": 15,
        "stem": "How should a resident shopkeeper respond?",
        "options": [
          "Select only the role held longest",
          "Send two identical independent votes",
          "Ask another person to sign the business form",
          "Declare both interests on one submission"
        ],
        "answer": 3,
        "explainVi": "Một người nộp một phiếu nhưng nêu được cả hai tư cách."
      }
    ]
  },
  {
    "part": 0,
    "id": "c1-05-ext-l3",
    "title": "Stone samples",
    "lines": [
      {
        "speaker": "Conservator",
        "en": "The pale strip on the sample panel was covered while the rest weathered outdoors. It isn't our recommended final colour. It gives you a starting point against which exposure can be judged, provided you compare the same stone.",
        "vi": "Dải nhạt trên tấm mẫu được che khi phần còn lại phơi ngoài trời. Đó không phải màu cuối khuyến nghị mà là mốc đánh giá tác động phơi ngoài nếu so cùng loại đá."
      }
    ],
    "questions": [
      {
        "qNum": 16,
        "stem": "What is the intended role of the pale strip?",
        "options": [
          "A reference for assessing change through exposure",
          "A compulsory colour standard for every facade",
          "A repair patch indicating the weakest stone",
          "A forecast of the fully weathered colour"
        ],
        "answer": 0,
        "explainVi": "Phần che là mốc đối chiếu trên cùng loại đá, không phải màu đích."
      }
    ]
  },
  {
    "part": 0,
    "id": "c1-05-ext-l4",
    "title": "Recording permission",
    "lines": [
      {
        "speaker": "Producer",
        "en": "Permission for the street recording covers the sound of the procession. The shopkeeper's interview afterwards has a separate release, still unsigned. The fact that both are on one file doesn't give them the same publication status.",
        "vi": "Quyền thu âm phố bao gồm âm thanh đoàn rước. Phỏng vấn chủ tiệm sau đó có giấy riêng chưa ký. Hai phần cùng tệp không khiến quyền công bố giống nhau."
      }
    ],
    "questions": [
      {
        "qNum": 17,
        "stem": "Which part currently falls outside the stated publication permission?",
        "options": [
          "The sound made by the procession",
          "Every sound in the shared file",
          "The interview following the procession",
          "Only the introduction before the procession"
        ],
        "answer": 2,
        "explainVi": "Giấy phỏng vấn riêng chưa ký, còn âm thanh đoàn rước đã được phép."
      }
    ]
  },
  {
    "part": 1,
    "id": "c1-05-ext-l5",
    "title": "The empty upper floor",
    "lines": [
      {
        "speaker": "Lea",
        "en": "Our count shows every ground-floor shop is occupied again. Can we describe the street as repopulated?",
        "vi": "Số liệu cho thấy tất cả cửa hàng tầng trệt có người thuê lại. Ta gọi phố đã đông cư dân trở lại được chứ?"
      },
      {
        "speaker": "Vu",
        "en": "Occupied commercially, yes. But the curtains upstairs haven't moved for months. A lease for a shop doesn't tell us who sleeps above it.",
        "vi": "Có hoạt động thương mại thì đúng. Nhưng rèm trên lầu không động mấy tháng. Hợp đồng cửa hàng không nói ai ngủ phía trên."
      },
      {
        "speaker": "Lea",
        "en": "Would a night-time light survey settle the point? A dark window should mean an empty room.",
        "vi": "Khảo sát đèn ban đêm có giải quyết được không? Cửa tối chắc là phòng trống."
      },
      {
        "speaker": "Vu",
        "en": "Or a resident who works nights. I'd use lights to choose questions, not to assign households. Ask landlords which units are available for long-term use, then speak separately to tenants about actual occupancy.",
        "vi": "Hoặc cư dân làm ca đêm. Nên dùng ánh đèn để đặt câu hỏi, không gán hộ dân. Hỏi chủ nhà căn nào cho thuê dài hạn, rồi hỏi riêng người thuê về tình hình ở thực."
      },
      {
        "speaker": "Lea",
        "en": "So even a full list of available units wouldn't establish a residential return. I'll change the heading to occupied shopfronts and leave the upstairs question open.",
        "vi": "Vậy ngay danh sách đủ căn có thể thuê cũng chưa xác nhận cư dân trở lại. Mình sửa tiêu đề thành mặt bằng cửa hàng có người dùng và để ngỏ tầng trên."
      }
    ],
    "questions": [
      {
        "qNum": 18,
        "stem": "What does Vu accept about the count?",
        "options": [
          "It establishes renewed commercial occupancy",
          "It establishes a return of permanent households",
          "It identifies all night-shift residents",
          "It establishes upper-floor rents"
        ],
        "answer": 0,
        "explainVi": "Vu đồng ý số liệu chứng minh hoạt động thương mại ở tầng trệt."
      },
      {
        "qNum": 19,
        "stem": "Why invoke a resident working nights?",
        "options": [
          "To propose keeping shops open longer",
          "To identify the typical tenant from a window count",
          "To deny that any rooms are empty",
          "To give an alternative explanation for a dark window"
        ],
        "answer": 3,
        "explainVi": "Cửa tối có thể do lịch sinh hoạt nên không đủ chứng cứ phòng trống."
      },
      {
        "qNum": 20,
        "stem": "How would Vu use the light survey?",
        "options": [
          "As a direct household register",
          "As a substitute for tenant interviews",
          "As a starting point for further enquiries",
          "As proof that landlords' leases are false"
        ],
        "answer": 2,
        "explainVi": "Vu dùng để chọn câu hỏi, không dùng để gán hộ dân."
      },
      {
        "qNum": 21,
        "stem": "Why narrow the heading at the end?",
        "options": [
          "Landlords have refused all long-term leases",
          "The shops have become private homes",
          "Availability and actual residence remain distinct",
          "The count excluded every ground-floor unit"
        ],
        "answer": 2,
        "explainVi": "Lea công nhận kể cả biết căn có thể thuê vẫn chưa biết có ai ở."
      }
    ]
  },
  {
    "part": 1,
    "id": "c1-05-ext-l6",
    "title": "Two names for a square",
    "lines": [
      {
        "speaker": "Tao",
        "en": "The enamel sign says Foundry Square. My interviewees call it Willow Corner. Shall we standardise the audio guide on the official name?",
        "vi": "Biển tráng men ghi Quảng trường Xưởng Đúc. Người mình phỏng vấn gọi là Góc Liễu. Ta thống nhất thuyết minh theo tên chính thức nhé?"
      },
      {
        "speaker": "Ruth",
        "en": "A visitor needs the sign to find the place, certainly. But one speaker says she met the early bus at Willow Corner. If we replace her words, listeners might assume the bus stopped in the middle of today's square.",
        "vi": "Khách cần biển để tìm chỗ, đúng. Nhưng có người kể đón xe sớm ở Góc Liễu. Nếu thay lời, thính giả có thể tưởng trạm ở giữa quảng trường hiện nay."
      },
      {
        "speaker": "Tao",
        "en": "I assumed the names were interchangeable.",
        "vi": "Mình tưởng hai tên thay thế cho nhau."
      },
      {
        "speaker": "Ruth",
        "en": "Ask her to mark the stop. It may have been the bend beside the old gate. Names can overlap without drawing the same boundary.",
        "vi": "Hỏi bà đánh dấu bến. Có thể là chỗ cua gần cổng cũ. Tên có thể chồng phạm vi mà không trùng ranh giới."
      },
      {
        "speaker": "Tao",
        "en": "Then the route can give visitors the present sign first and preserve the expression in the quotation. I'll hold off on the map pin until she identifies the spot.",
        "vi": "Vậy hướng dẫn nêu biển hiện nay trước rồi giữ cách gọi trong trích dẫn. Mình sẽ chờ bà chỉ địa điểm mới ghim bản đồ."
      }
    ],
    "questions": [
      {
        "qNum": 22,
        "stem": "What practical value does Ruth concede to the official name?",
        "options": [
          "It helps a visitor locate the area",
          "It dates the bus timetable",
          "It guarantees the old stop is unchanged",
          "It was used by all interviewees"
        ],
        "answer": 0,
        "explainVi": "Biển hiện nay giúp người tham quan tìm đúng khu."
      },
      {
        "qNum": 23,
        "stem": "What error could replacing the speaker's words introduce?",
        "options": [
          "Making a public bus sound privately owned",
          "Implying the speaker worked at the foundry",
          "Changing the order of the bus services",
          "Assigning an old stop to the wrong part of today's space"
        ],
        "answer": 3,
        "explainVi": "Hai tên có thể khác phạm vi nên dễ đặt nhầm vị trí bến cũ."
      },
      {
        "qNum": 24,
        "stem": "What assumption does Tao revise?",
        "options": [
          "That the enamel sign exists",
          "That interviews can be included in guides",
          "That visitors should be given directions",
          "That the two place names have identical geographical scope"
        ],
        "answer": 3,
        "explainVi": "Tao ban đầu coi hai tên hoàn toàn thay thế được."
      },
      {
        "qNum": 25,
        "stem": "Which decision remains pending?",
        "options": [
          "Whether to preserve the quoted expression",
          "Whether to mention the current sign",
          "Placement of the map marker",
          "Choosing between bus and walking tours"
        ],
        "answer": 2,
        "explainVi": "Chờ người kể chỉ đúng chỗ rồi ghim."
      }
    ]
  },
  {
    "part": 2,
    "id": "c1-05-ext-l7",
    "title": "The ticket that counted twice",
    "lines": [
      {
        "speaker": "Analyst",
        "en": "When the restored mill opened, its managers set out to show that residents as well as tourists used the building. At the ticket desk visitors could choose a local day pass or a standard pass. We initially treated the local day passes as a count of residents. That seemed reasonable until we watched a family arrive. The grandmother lived nearby and bought a local pass. Her visiting grandson qualified for free entry, so he appeared in neither paid category. A second resident had bought a standard pass online because he hadn't brought the document needed for the discount. It wasn't enough to say that one error cancelled the other: their sizes were unknown and the questions they affected were different. We kept ticket sales for accounting, then sampled entries at several times and asked where people usually lived. We asked whether this was a repeat visit too. A building sustained by neighbours returning weekly may have few distinct local visitors but many local visits. Neither figure deserves to replace the other. One describes breadth of reach; the other can reveal a habit. If a grant aims to encourage that habit, counting a returning neighbour twice is informative, provided we say what it is we are counting.",
        "vi": "Khi nhà máy xay phục dựng mở cửa, quản lý muốn chứng minh cả cư dân lẫn du khách đến. Chúng tôi coi số vé ngày ưu đãi địa phương là số cư dân. Một bà ở gần mua vé đó; cháu ở nơi khác được miễn nên không nằm trong nhóm vé trả tiền. Cư dân khác mua vé chuẩn online vì không mang giấy để giảm giá. Không thể bảo các sai lệch tự triệt tiêu vì chưa biết độ lớn và chúng ảnh hưởng các câu hỏi khác nhau. Chúng tôi giữ số vé cho kế toán, lấy mẫu người vào nhiều giờ, hỏi nơi ở thường lệ và đã ghé trước đây chưa. Có ít cư dân khác nhau nhưng nhiều lượt địa phương nếu hàng xóm trở lại hằng tuần. Một số thể hiện độ phủ, số kia hé lộ thói quen. Nếu tài trợ nhằm khuyến khích thói quen thì đếm một hàng xóm hai lần có ý nghĩa miễn nói rõ đang đếm gì."
      }
    ],
    "questions": [
      {
        "qNum": 26,
        "stem": "Why did the online buyer undermine the initial interpretation?",
        "options": [
          "A resident could appear in the standard paid category",
          "The online system counted every pass twice",
          "Residents were barred from local passes",
          "The buyer entered without any ticket"
        ],
        "answer": 0,
        "explainVi": "Thiếu giấy ưu đãi nên cư dân vẫn mua vé chuẩn."
      },
      {
        "qNum": 27,
        "stem": "What does the grandson illustrate?",
        "options": [
          "Local residents always bring paying guests",
          "Every free entrant lives nearby",
          "Paid categories can omit a visitor altogether",
          "A pass identifies everyone in a family"
        ],
        "answer": 2,
        "explainVi": "Cháu miễn phí không hiện trong cả hai nhóm vé trả tiền."
      },
      {
        "qNum": 28,
        "stem": "Why resist assuming that the discrepancies cancel?",
        "options": [
          "Their magnitudes and effects have not been established",
          "All ticket data are financially inaccurate",
          "The categories have identical eligibility rules",
          "A standard ticket always costs twice as much"
        ],
        "answer": 0,
        "explainVi": "Không có căn cứ về độ lớn và câu hỏi bị ảnh hưởng còn khác nhau."
      },
      {
        "qNum": 29,
        "stem": "What can distinguish regular use from broad reach?",
        "options": [
          "Replacing entry samples with total income",
          "Interviewing only discount holders",
          "Counting only the busiest opening day",
          "Separating repeat visits from distinct visitors"
        ],
        "answer": 3,
        "explainVi": "Một người quay lại nhiều lần tạo nhiều lượt nhưng chỉ một người riêng biệt."
      },
      {
        "qNum": 30,
        "stem": "Under what condition is counting the neighbour twice appropriate?",
        "options": [
          "The grant requires proof of two different users",
          "The neighbour buys different ticket types",
          "The second visit occurs at another entrance",
          "The measure explicitly concerns visits and recurring use"
        ],
        "answer": 3,
        "explainVi": "Nếu đếm lượt để đánh giá thói quen thì lặp người có ý nghĩa."
      }
    ]
  },
  {
    "part": 2,
    "id": "c1-05-ext-l8",
    "title": "Keeping a bell on time",
    "lines": [
      {
        "speaker": "Engineer",
        "en": "When we restored the clock above the assembly hall, the council wanted its original mechanism kept in service. The old bell had always sounded slightly after the minute shown on the face. A spring released a lever, and the lever took a moment to lift the hammer. We could have fitted an electronic signal that made sound and display agree more precisely. One councillor called that a correction; a clockmaker called it the loss of a characteristic delay. Neither description told us how the clock was used outside the workshop. At a nearby school the caretaker waited for the bell before opening the playground, while a camera enthusiast timed photographs from the minute hand. They relied on different signals and neither needed them to be perfectly simultaneous. What did matter was predictability. After rain, the worn lever sometimes stuck for an extra interval, so that the caretaker waited much longer than usual. We repaired the sticking part but retained the ordinary delay. Our public note records what we changed and why. Had we claimed simply to have returned the clock to its original state, we would have concealed a present-day choice about which departures from exact time counted as faults and which counted as the behaviour worth preserving.",
        "vi": "Khi phục dựng đồng hồ hội trường, hội đồng muốn giữ bộ máy gốc hoạt động. Chuông vốn kêu hơi sau phút hiện trên mặt vì lò xo nhả cần và cần mất thời gian nâng búa. Tín hiệu điện tử có thể đồng bộ hơn. Một nghị viên gọi đó là sửa sai, thợ đồng hồ gọi là mất độ trễ đặc trưng. Hai cách nói chưa cho biết cách dùng thực tế. Bác phụ trách trường đợi chuông mới mở sân, người chụp ảnh canh kim phút. Họ dùng tín hiệu khác nhau, không cần chúng trùng khít nhưng cần ổn định. Sau mưa, cần mòn đôi khi kẹt làm trễ bất thường. Chúng tôi sửa chỗ kẹt, giữ độ trễ thường và ghi công khai lý do. Nếu chỉ nói trả về trạng thái gốc sẽ che lựa chọn hiện nay về sai lệch nào là lỗi và sai lệch nào là đặc tính nên giữ."
      }
    ],
    "questions": [
      {
        "qNum": 31,
        "stem": "What produced the normal delay in the restored mechanism?",
        "options": [
          "An error in the camera's timing",
          "An electronic signal set to the wrong minute",
          "A sequence of physical actions before the strike",
          "Rain entering the playground"
        ],
        "answer": 2,
        "explainVi": "Lò xo nhả cần rồi cần nâng búa nên mất một khoảng nhỏ."
      },
      {
        "qNum": 32,
        "stem": "Why contrast the councillor and clockmaker?",
        "options": [
          "They interpret greater synchronisation differently",
          "They disagree on the identity of the broken spring",
          "They rely on the same signal outside the hall",
          "They propose removing the clock face"
        ],
        "answer": 0,
        "explainVi": "Một người xem đồng bộ là sửa đúng, người kia coi mất đặc trưng."
      },
      {
        "qNum": 33,
        "stem": "What requirement did the two local users share?",
        "options": [
          "Perfect agreement between hand and bell",
          "The use of a digital display",
          "An earlier opening of the playground",
          "A dependable signal for their own activity"
        ],
        "answer": 3,
        "explainVi": "Mỗi người dùng tín hiệu riêng nhưng đều cần tính dự đoán được."
      },
      {
        "qNum": 34,
        "stem": "Which behaviour did the repair target?",
        "options": [
          "Unusual additional delay from intermittent sticking",
          "Every interval between the hand and the bell",
          "The caretaker's habit of waiting outside",
          "The normal time needed to raise the hammer"
        ],
        "answer": 0,
        "explainVi": "Chỉ sửa tình trạng cần mòn kẹt sau mưa."
      },
      {
        "qNum": 35,
        "stem": "Why publish the reasoning behind the repair?",
        "options": [
          "To establish that no contemporary choice was made",
          "To promise future users exact electronic time",
          "To acknowledge the judgement involved in defining a fault",
          "To claim every original component was untouched"
        ],
        "answer": 2,
        "explainVi": "Ghi lý do làm rõ lựa chọn hiện tại giữa lỗi và đặc tính đáng bảo tồn."
      }
    ]
  }
];
  for (const {part,...rec} of additions) exam.listening[part].recordings.push(rec);
  exam.listening.forEach((p,i)=>{p.partLabel=["Part 1 • Thông báo","Part 2 • Hội thoại","Part 3 • Bài nói"][i];});
}
