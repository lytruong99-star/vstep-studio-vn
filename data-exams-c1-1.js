/* ==========================================================================
   VSTEP C1 PRACTICE EXAMS (Part A: Đề C1-01, C1-02, C1-03)
   Bám sát 100% Đề cương thi VSTEP Bậc 5 (8.5–10.0) — Quyết định 729/QĐ-BGDĐT
   Độ khó phân hóa cao: Suy luận sâu, Thái độ/Hàm ý, Chèn câu [A][B][C][D],
   Nghị luận phản biện đa tầng & Diễn đạt học thuật tinh xác.
   ========================================================================== */

window.VSTEP_EXAMS_C1 = [
  // =========================================================================
  // ĐỀ C1-01: Trí tuệ Nhân tạo, Thiên kiến Thuật toán & Đạo đức Tri thức
  // =========================================================================
  {
    id: 'c1-01',
    code: 'Đề C1-01',
    level: 'C1',
    targetBand: '8.5 – 9.5 (Bậc 5)',
    title: 'Trí tuệ Nhân tạo, Thiên kiến Thuật toán & Đánh giá Năng lực Tri thức',
    themeVi: 'Công nghệ Cao & Đạo đức Học thuật',
    syllabusNotesVi: [
      'Nghe hiểu C1: Xử lý thông báo hội nghị khoa học có nhiều điều kiện lồng ghép (Part 1), tranh luận đạo đức dữ liệu (Part 2) và bài giảng phân tích thiên kiến thuật toán (Part 3).',
      'Đọc hiểu C1: Văn bản học thuật ~515 từ về đánh giá năng lực thời AI với câu hỏi Inference, Rhetorical Purpose, Author Attitude & Sentence Insertion [A][B][C][D].',
      'Viết & Nói C1: Thư kiến nghị học thuật gửi Hội đồng Khoa học (Register chuẩn) + Luận Evaluative C1 (≥280 từ) có đảo ngữ nhượng bộ & lập luận phản biện sâu.'
    ],
    listening: [
      {
        partLabel: 'Part 1 • Thông báo học thuật (Câu 1–3)',
        recordings: [
          {
            id: 'c101-l1',
            title: 'Announcement 1 — Quy định công bố sử dụng AI cho Tạp chí Khoa học',
            lines: [
              {
                speaker: 'Editor',
                en: 'Contributors submitting manuscripts to the Asia-Pacific Journal of Bioethics must now include a standardized AI Disclosure Statement prior to peer review. Using generative tools strictly for grammar proofreading or formatting tables is permissible if declared; however, listing an AI model as a co-author or submitting synthetic data without raw experimental logs will trigger immediate desk rejection.',
                vi: 'Tác giả gửi bản thảo tới Tạp chí Đạo đức Sinh học Châu Á - Thái Bình Dương nay bắt buộc đính kèm Tuyên bố Minh bạch AI trước vòng phản biện kín. Dùng công cụ tạo sinh thuần túy để hiệu đính ngữ pháp hoặc định dạng bảng được phép nếu khai báo rõ; tuy nhiên, ghi mô hình AI làm đồng tác giả hoặc nộp dữ liệu mô phỏng thiếu nhật ký thực nghiệm gốc sẽ bị từ chối ngay tại bàn biên tập.'
              }
            ],
            questions: [
              {
                qNum: 1,
                stem: 'Under the journal’s new policy, which use of generative AI is acceptable?',
                options: [
                  'Credit-sharing with an AI system listed as a co-author',
                  'Generating synthetic clinical records without original lab logs',
                  'Polishing grammatical phrasing provided the usage is formally disclosed',
                  'Submitting unverified literature summaries without notifying editors'
                ],
                answer: 2,
                explainVi: 'Chỉ cho phép dùng để rà lỗi ngữ pháp/định dạng bảng với điều kiện phải khai báo minh bạch ("permissible if declared").'
              }
            ]
          },
          {
            id: 'c101-l2',
            title: 'Announcement 2 — Cấp quyền truy cập cụm máy chủ tính toán',
            lines: [
              {
                speaker: 'Administrator',
                en: 'Doctoral fellows requesting high-performance GPU hours on Cluster Orion for the spring cycle should note a procedural revision. Rather than allocating quotas on a first-come, first-served basis, the Review Board will prioritize reproducible codebases that have passed a preliminary efficiency benchmark on local nodes before March 12.',
                vi: 'Nghiên cứu sinh đề nghị cấp giờ GPU hiệu năng cao trên Cụm Orion học kỳ xuân lưu ý thay đổi quy trình. Thay vì phân bổ theo thứ tự nộp trước được trước, Hội đồng sẽ ưu tiên các mã nguồn có thể tái lập và đã vượt qua bài kiểm chuẩn hiệu suất trên nút máy cục bộ trước ngày 12/03.'
              }
            ],
            questions: [
              {
                qNum: 2,
                stem: 'How will GPU computing hours on Cluster Orion now be awarded?',
                options: [
                  'Strictly in the order applications arrive',
                  'Exclusively to first-year undergraduate teams',
                  'Based on reproducible code that clears an efficiency test before March 12',
                  'Equally split among all departments without review'
                ],
                answer: 2,
                explainVi: 'Bỏ cơ chế "first-come, first-served", chuyển sang ưu tiên mã nguồn tái lập được và vượt qua bài kiểm chuẩn hiệu suất trước 12/03.'
              }
            ]
          },
          {
            id: 'c101-l3',
            title: 'Announcement 3 — Phiên hội thảo đối thoại Chính sách Số',
            lines: [
              {
                speaker: 'Moderator',
                en: 'Before our keynote debate on algorithmic governance begins, please note that the session operates under the Chatham House Rule. Attendees are free to reference insights shared today in public briefings, provided neither the speaker’s identity nor their institutional affiliation is revealed without explicit written consent.',
                vi: 'Trước khi phiên tranh luận về quản trị thuật toán bắt đầu, xin lưu ý phiên họp áp dụng Quy tắc Chatham House. Đại biểu được tự do dẫn lại các nhận định chia sẻ hôm nay trong báo cáo công khai, với điều kiện không tiết lộ danh tính diễn giả hay cơ quan của họ nếu chưa có văn bản chấp thuận.'
              }
            ],
            questions: [
              {
                qNum: 3,
                stem: 'What restriction does the Chatham House Rule impose on attendees?',
                options: [
                  'No notes or summaries may ever leave the conference room',
                  'Ideas may be cited publicly, but speakers and their organizations must remain anonymous unless consent is given',
                  'Only journalists with press badges may ask questions',
                  'Audio recordings must be posted online within twenty-four hours'
                ],
                answer: 1,
                explainVi: 'Được dẫn lại nội dung nhận định công khai, nhưng không được nêu danh tính hay cơ quan của người phát ngôn nếu chưa được đồng ý bằng văn bản.'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 2 • Hội thoại chuyên sâu (Câu 4–7)',
        recordings: [
          {
            id: 'c101-l4',
            title: 'Conversation — Thẩm định phần mềm AI sàng lọc X-quang tại Bệnh viện Đa khoa',
            lines: [
              {
                speaker: 'Woman',
                en: 'Dr. Hung, I finished reviewing the vendor’s validation brochure for that chest X-ray triage AI. They report ninety-six percent diagnostic accuracy on their European hospital dataset—pretty impressive at first glance.',
                vi: 'Thưa TS. Hùng, tôi vừa xem xong báo cáo thẩm định của hãng cho phần mềm AI phân loại phim X-quang ngực. Họ báo cáo độ chính xác chẩn đoán 96% trên tập dữ liệu bệnh viện châu Âu—thoạt nhìn rất ấn tượng.'
              },
              {
                speaker: 'Man',
                en: 'Impressive in Lisbon or Zurich, perhaps—but look closely at the patient demographics and scanner models listed in the appendix. Over eighty percent of their training images came from brand-new digital radiography units, whereas our provincial satellite clinics still operate older analog-to-digital machines with higher background noise.',
                vi: 'Ấn tượng ở Lisbon hay Zurich đấy—nhưng hãy xem kỹ nhân khẩu học bệnh nhân và dòng máy chụp ở phần phụ lục. Hơn 80% ảnh huấn luyện lấy từ máy X-quang kỹ thuật số đời mới, trong khi các phòng khám vệ tinh tuyến tỉnh của ta vẫn dùng máy đời cũ có độ nhiễu nền cao hơn.'
              },
              {
                speaker: 'Woman',
                en: 'Exactly what I suspected—domain shift! Plus, tuberculosis prevalence in Southeast Asia differs markedly from Western Europe, so false negatives on atypical lesions could carry grave clinical consequences.',
                vi: 'Đúng như tôi nghi ngờ—sự lệch miền dữ liệu (domain shift)! Thêm nữa, tỷ lệ lao phổi ở Đông Nam Á khác biệt rõ rệt so với Tây Âu, nên âm tính giả ở các tổn thương không điển hình có thể gây hậu quả lâm sàng nghiêm trọng.'
              },
              {
                speaker: 'Man',
                en: 'We shouldn’t reject the tool outright, though, because nighttime emergency workloads are brutal. Let’s negotiate a six-month "shadow-mode" trial: the AI flags scans silently in the background without altering treatment while our senior radiologists benchmark its real-world sensitivity on local images before we commit a cent.',
                vi: 'Tuy nhiên, ta cũng không nên gạt bỏ công cụ ngay, vì áp lực trực cấp cứu đêm rất nặng. Hãy đàm phán chạy thử "chế độ ẩn" (shadow-mode) trong 6 tháng: AI chạy ngầm đánh dấu phim mà không can thiệp phác đồ để các bác sĩ chẩn đoán hình ảnh giàu kinh nghiệm kiểm chuẩn độ nhạy thực tế trên phim địa phương trước khi chi một đồng nào.'
              }
            ],
            questions: [
              {
                qNum: 4,
                stem: 'Why is Dr. Hung cautious about the vendor’s 96-percent accuracy claim?',
                options: [
                  'The vendor refused to share any European hospital figures',
                  'The AI was trained predominantly on newer scanners unlike those in local satellite clinics',
                  'European radiologists disagreed on how to read chest scans',
                  'The software takes thirty minutes to process each image'
                ],
                answer: 1,
                explainVi: 'Hơn 80% ảnh huấn luyện đến từ máy chụp đời mới, khác biệt hoàn toàn về độ nhiễu nền với thiết bị tại các phòng khám vệ tinh tuyến tỉnh.'
              },
              {
                qNum: 5,
                stem: 'What additional regional risk does the woman identify?',
                options: [
                  'Higher electricity tariffs during nighttime emergency shifts',
                  'Differences in local disease prevalence such as tuberculosis increasing the risk of missed atypical cases',
                  'Insufficient English proficiency among hospital receptionists',
                  'Incompatible file formats across European laptops'
                ],
                answer: 1,
                explainVi: 'Tỷ lệ lưu hành lao phổi ở Đông Nam Á khác Tây Âu, làm tăng nguy cơ âm tính giả trên các tổn thương không điển hình.'
              },
              {
                qNum: 6,
                stem: 'How does the proposed "shadow-mode" trial protect patient safety?',
                options: [
                  'It limits AI screening strictly to healthy volunteer athletes',
                  'The AI operates silently without influencing treatment while senior doctors verify its local accuracy',
                  'Patients sign waivers allowing software to replace overnight doctors',
                  'It sends every scan to Zurich for manual double-checking'
                ],
                answer: 1,
                explainVi: '"the AI flags scans silently in the background without altering treatment while our senior radiologists benchmark its real-world sensitivity".'
              },
              {
                qNum: 7,
                stem: 'What best describes the speakers’ overall stance toward adopting clinical AI?',
                options: [
                  'Unconditionally enthusiastic',
                  'Categorically opposed to all automation',
                  'Pragmatically skeptical—open to adoption only after rigorous local validation',
                  'Indifferent as long as the vendor offers a discount'
                ],
                answer: 2,
                explainVi: 'Thái độ C1 chuẩn xác: thận trọng thực tế (không bác bỏ mù quáng vì cần giảm tải trực đêm, nhưng kiên quyết kiểm chuẩn nội địa trước khi mua).'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 3 • Bài giảng đại học C1 (Câu 8–12)',
        recordings: [
          {
            id: 'c101-l5',
            title: 'Lecture — Thiên kiến Tự động hóa (Automation Bias) & Bẫy Tin tưởng Mù quáng',
            lines: [
              {
                speaker: 'Professor',
                en: 'Engineers originally envisioned human-AI collaboration as a foolproof safety net: machines would process vast datasets swiftly while vigilant human experts caught occasional algorithmic blunders. Yet empirical trials in aviation cockpits, financial auditing, and medical triage reveal an unsettling paradox termed automation bias.',
                vi: 'Các kỹ sư ban đầu hình dung sự phối hợp người–AI như tấm lưới an toàn tuyệt đối: máy xử lý dữ liệu khổng lồ còn chuyên gia con người cảnh giác bắt các lỗi thuật toán. Thế nhưng thực nghiệm trong buồng lái hàng không, kiểm toán tài chính và phân loại y khoa lại bộc lộ một nghịch lý đáng ngại gọi là thiên kiến tự động hóa.'
              },
              {
                speaker: 'Professor',
                en: 'Human cognition is evolutionarily wired to conserve mental energy. Once an automated system demonstrates ninety-percent reliability over several weeks, operators unconsciously stop cross-checking primary evidence—gradually slipping from active decision-makers into passive "rubber-stampers" who override their own accurate intuition whenever the screen flashes a confident recommendation.',
                vi: 'Nhận thức con người được tiến hóa để tiết kiệm năng lượng tinh thần. Một khi hệ thống tự động đạt độ tin cậy 90% suốt vài tuần, người vận hành vô thức ngừng kiểm tra chéo dữ liệu gốc—dần trượt từ người ra quyết định chủ động sang người "đóng dấu thụ động", thậm chí gạt bỏ trực giác đúng đắn của chính mình khi màn hình hiện khuyến nghị đầy tự tin.'
              },
              {
                speaker: 'Professor',
                en: 'Crucially, adding a simple warning banner—"AI may make mistakes"—barely dents this effect. What genuinely restores critical vigilance is "cognitive forcing": requiring the human expert to commit to a preliminary hypothesis before the AI reveals its suggestion, and displaying calibrated uncertainty intervals rather than a single authoritative verdict.',
                vi: 'Điều cốt lõi là thêm một dòng cảnh báo đơn giản—"AI có thể mắc lỗi"—gần như không làm suy chuyển hiệu ứng này. Thứ thực sự khôi phục sự tỉnh táo phản biện là "cưỡng bức nhận thức chủ động" (cognitive forcing): buộc chuyên gia ghi nhận giả thuyết sơ bộ trước khi AI hiển thị gợi ý, đồng thời trình bày khoảng bất định được hiệu chuẩn thay vì một phán quyết tuyệt đối.'
              }
            ],
            questions: [
              {
                qNum: 8,
                stem: 'What original expectation about human-AI teamwork does automation bias undermine?',
                options: [
                  'That computers calculate faster than human beings',
                  'That human oversight will consistently catch occasional algorithmic errors',
                  'That aviation pilots enjoy reading printed flight manuals',
                  'That automated systems require regular software patches'
                ],
                answer: 1,
                explainVi: 'Kỳ vọng ban đầu rằng con người sẽ luôn tỉnh táo bắt lỗi máy bị sụp đổ bởi thiên kiến tự động hóa.'
              },
              {
                qNum: 9,
                stem: 'Why do experienced professionals turn into passive "rubber-stampers" over time?',
                options: [
                  'Software locks them out of viewing original patient files',
                  'Consistent high accuracy lulls energy-conserving human minds into suspending independent verification',
                  'Managers penalize operators who disagree with automated scores',
                  'Screen fonts make primary evidence too small to read'
                ],
                answer: 1,
                explainVi: 'Độ chính xác ~90% kéo dài ru ngủ cơ chế tiết kiệm năng lượng của não, khiến chuyên gia ngừng kiểm tra chéo bằng chứng gốc.'
              },
              {
                qNum: 10,
                stem: 'What does the professor say about placing a generic "AI may make mistakes" disclaimer on screen?',
                options: [
                  'It completely eliminates automation bias in hospitals',
                  'It has minimal real impact on reducing over-reliance',
                  'It slows aviation response times dangerously',
                  'It encourages operators to switch off AI permanently'
                ],
                answer: 1,
                explainVi: '"barely dents this effect" = hầu như không làm giảm đáng kể hiệu ứng ỷ lại.'
              },
              {
                qNum: 11,
                stem: 'How does "cognitive forcing" strengthen independent human judgment?',
                options: [
                  'By hiding raw data until the machine finishes diagnosing',
                  'By requiring experts to form their own initial assessment before seeing the AI’s output',
                  'By increasing the frequency of loud alarm chimes',
                  'By restricting AI usage to junior trainees only'
                ],
                answer: 1,
                explainVi: 'Yêu cầu chuyên gia chốt nhận định sơ bộ trước khi AI hiện kết quả giúp giữ vững tư duy độc lập.'
              },
              {
                qNum: 12,
                stem: 'Why should AI interfaces display uncertainty intervals instead of a single verdict?',
                options: [
                  'To shorten software development budgets',
                  'To avoid projecting false certainty that discourages critical scrutiny',
                  'To confuse unauthorized external hackers',
                  'To meet printing layout standards in financial reports'
                ],
                answer: 1,
                explainVi: 'Hiển thị khoảng bất định được hiệu chuẩn giúp tránh vẻ "phán quyết tuyệt đối" dễ khiến con người tin mù quáng.'
              }
            ]
          }
        ]
      }
    ],
    reading: {
      title: 'Rethinking Merit and Authorship: Academic Assessment in the Era of Generative Models',
      topicVi: 'Triết lý Giáo dục Đại học & Công nghệ Tạo sinh',
      wordCount: 525,
      passageHtml: `
        <p><span class="para-tag">[1]</span> For more than a century, the unsupervised take-home essay functioned as higher education’s gold standard for verifying intellectual maturity. Submitting three thousand words of coherent prose was treated as transparent proxy evidence that a student had wrestled with primary texts, synthesized rival theories, and refined an argument through iterative drafting. <mark class="ev-mark" data-ev="c101r1">Large language models have shattered that implicit equation: polished, grammatically immaculate essays can now be conjured in twelve seconds, severing the traditional link between the final artifact and the cognitive struggle that once produced it.</mark></p>

        <p><span class="para-tag">[2]</span> Initial institutional reactions oscillated between two equally fragile extremes. <mark class="ev-mark" data-ev="c101r2">Some faculties rushed to deploy commercial "AI detectors," only to confront mounting empirical evidence that such classifiers generate alarming false-positive rates—disproportionately flagging clear, formulaic prose written by diligent non-native English speakers.</mark> Others retreated wholesale to timed, closed-book handwritten examinations, a nostalgic remedy that curbs digital cheating yet poorly measures how modern scholars actually research, verify citations, and revise complex policy briefs over several weeks.</p>

        <p><span class="para-tag">[3]</span> Assessment theorists increasingly argue that the crisis merely exposes a flaw predating artificial intelligence: over-indexing on finished products while rendering the intellectual process invisible. <span class="ins-marker">[A]</span> <mark class="ev-mark" data-ev="c101r3">When grades hinge exclusively on a pristine PDF uploaded at midnight, students face perverse incentives to outsource messy thinking.</mark> <span class="ins-marker">[B]</span> <mark class="ev-mark" data-ev="c101r4">A more resilient architecture—termed "process-transparent assessment"—evaluates staged research logs, annotated bibliographies documenting dead-end hypotheses, and brief ten-minute oral defenses in which undergraduates explain why they rejected alternative frameworks.</mark> <span class="ins-marker">[C]</span> Remarkably, even a five-minute conversational probe effortlessly distinguishes a scholar who genuinely internalized an argument from a passive prompt-copier. <span class="ins-marker">[D]</span></p>

        <p><span class="para-tag">[4]</span> Crucially, redesigning evaluation does not entail banishing computational assistants from classrooms. <mark class="ev-mark" data-ev="c101r5">Just as pocket calculators neither destroyed mathematics nor excused children from grasping arithmetic principles, generative models invite faculties to bifurcate coursework deliberately.</mark> Foundational seminars preserve unassisted writing and live analytical drills so students build core <mark class="ev-mark" data-ev="c101r6">fluency</mark> without crutches; upper-level capstones then integrate AI openly, grading students on how rigorously <mark class="ev-mark" data-ev="c101r7">they</mark> audit hallucinated claims, interrogate algorithmic framing, and add empirical fieldwork that no statistical model can fabricate.</p>

        <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="c101r8">Implementing oral defenses and staged portfolios undeniably demands institutional courage, as bloated seminar ratios leave overburdened lecturers scarce hours for individualized dialogue.</mark> <mark class="ev-mark" data-ev="c101r9">Yet clinging to obsolete policing software while ignoring structural teaching loads is a losing arms race.</mark> <mark class="ev-mark" data-ev="c101r10">Ultimately, the rise of fluent machines compels universities to reclaim their deepest mandate—not certifying who can assemble plausible paragraphs, but cultivating independent minds capable of questioning, verifying, and standing publicly behind their own reasoning.</mark></p>
      `,
      questions: [
        {
          id: 'c101r1', qNum: 1, type: 'Detail',
          stem: 'According to paragraph 1, what fundamental assumption about take-home essays have large language models broken?',
          options: [
            'That essays must exceed three thousand words to be rigorous',
            'That polished written output automatically proves the author underwent deep cognitive effort',
            'That university students prefer printed libraries over online journals',
            'That grammatical accuracy matters more than theoretical originality'
          ],
          answer: 1, evidenceId: 'c101r1',
          explainVi: 'Mô hình ngôn ngữ lớn phá vỡ mối liên hệ mặc định giữa "sản phẩm văn bản bóng bẩy" và "quá trình vật lộn nhận thức của người viết".'
        },
        {
          id: 'c101r2', qNum: 2, type: 'Detail',
          stem: 'Why did commercial AI-detection software prove ethically problematic in paragraph 2?',
          options: [
            'It failed to detect text generated in under twelve seconds',
            'It frequently misidentified authentic writing—especially by non-native English students—as machine-generated',
            'It violated university copyright rules on published textbooks',
            'It could only scan handwritten examination booklets'
          ],
          answer: 1, evidenceId: 'c101r2',
          explainVi: 'Phần mềm phát hiện AI tạo tỷ lệ dương tính giả đáng báo động, đặc biệt quy chụp oan văn phong mạch lạc của sinh viên không phải bản xứ.'
        },
        {
          id: 'c101r3', qNum: 3, type: 'Inference',
          stem: 'What criticism does paragraph 2 imply about returning exclusively to timed, closed-book handwritten exams?',
          options: [
            'Students can still smuggle language models into exam rooms easily',
            'While reducing cheating, timed exams poorly reflect real-world scholarly research and multi-week revision',
            'Handwritten prose takes too long for professors to decipher accurately',
            'Closed-book tests discriminate against native English speakers'
          ],
          answer: 1, evidenceId: 'c101r2',
          explainVi: 'Thi viết tay đóng sách ngăn gian lận số nhưng lại kém tương thích với cách học giả hiện đại nghiên cứu, kiểm chứng trích dẫn và hiệu đính dài ngày.'
        },
        {
          id: 'c101r4', qNum: 4, type: 'Insertion',
          stem: 'In which position — [A], [B], [C], or [D] — in paragraph 3 would the following sentence best fit?\n"Reversing that incentive requires making the messy evolution of thought itself the central object of evaluation."',
          options: ['[A]', '[B]', '[C]', '[D]'],
          answer: 1, evidenceId: 'c101r4',
          explainVi: 'Trước [B] nói về động cơ sai lệch ("perverse incentives to outsource messy thinking"); câu chèn bắt nối chính xác bằng "Reversing that incentive requires making the messy evolution of thought..." dẫn sang giải pháp "process-transparent assessment" ngay sau [B].'
        },
        {
          id: 'c101r5', qNum: 5, type: 'Purpose',
          stem: 'Why does the author invoke "pocket calculators" in paragraph 4?',
          options: [
            'To argue that mathematical equations are simpler than academic essays',
            'To illustrate how education can separate foundational skill-building from later tool-assisted advanced work',
            'To prove that banning calculators improved university graduation rates',
            'To suggest that humanities professors lack quantitative training'
          ],
          answer: 1, evidenceId: 'c101r5',
          explainVi: 'Phép loại suy với máy tính bỏ túi minh họa mô hình tách 2 tầng: nền tảng làm không công cụ để rèn nội lực, bậc cao tích hợp công cụ để thẩm định và giải bài toán phức tạp.'
        },
        {
          id: 'c101r6', qNum: 6, type: 'Vocab',
          stem: 'In paragraph 4, the word "bifurcate" (as seen in "bifurcate coursework deliberately") is closest in meaning to ______.',
          options: ['divide into two distinct tracks', 'abandon permanently', 'merge randomly', 'outsource commercially'],
          answer: 0, evidenceId: 'c101r5',
          explainVi: '"Bifurcate" (từ học thuật C1, tiền tố bi- = hai) nghĩa là chia tách chủ đích thành hai nhánh riêng biệt (cơ sở không dùng AI vs nâng cao dùng AI có kiểm định).'
        },
        {
          id: 'c101r7', qNum: 7, type: 'Reference',
          stem: 'The word "they" in paragraph 4 refers to ______.',
          options: ['generative models', 'foundational seminars', 'students', 'hallucinated claims'],
          answer: 2, evidenceId: 'c101r7',
          explainVi: '"grading students on how rigorously they audit hallucinated claims..." — "they" quy chiếu về sinh viên (students).'
        },
        {
          id: 'c101r8', qNum: 8, type: 'Detail',
          stem: 'What structural barrier complicates adopting oral defenses and staged portfolios (paragraph 5)?',
          options: [
            'Students universally refuse to speak aloud during examinations',
            'Oversized class ratios leave lecturers too little time for individualized assessment',
            'Oral examinations cannot be graded using clear rubrics',
            'Universities lack microphones in seminar rooms'
          ],
          answer: 1, evidenceId: 'c101r8',
          explainVi: 'Sĩ số lớp quá đông ("bloated seminar ratios") khiến giảng viên quá tải thiếu quỹ giờ đối thoại từng sinh viên.'
        },
        {
          id: 'c101r9', qNum: 9, type: 'Attitude',
          stem: 'How does the author view continuing to invest primarily in AI-policing detection software?',
          options: [
            'As a futile arms race that dodges necessary structural teaching reforms',
            'As the most cost-effective long-term shield for academic integrity',
            'As an unavoidable compromise until calculators improve',
            'As a fair measure welcomed by non-native scholars'
          ],
          answer: 0, evidenceId: 'c101r9',
          explainVi: 'Tác giả gọi đó là "a losing arms race" (cuộc chạy đua vũ trang cầm chắc thất bại) né tránh bài toán cấu trúc sĩ số và đổi mới đánh giá.'
        },
        {
          id: 'c101r10', qNum: 10, type: 'Main Idea',
          stem: 'What is the overarching thesis of the passage?',
          options: [
            'Universities should eliminate written assignments across all degree programs',
            'Generative AI compels higher education to replace product-only grading with process-transparent, critical assessment',
            'Commercial AI detectors should be calibrated specifically for non-native writers',
            'Handwritten examinations remain the sole reliable indicator of scholarly merit'
          ],
          answer: 1, evidenceId: 'c101r10',
          explainVi: 'Luận điểm xuyên suốt: AI buộc đại học chuyển từ chấm sản phẩm cuối cùng sang đánh giá minh bạch quá trình, kết hợp vấn đáp và kiểm định phản biện.'
        }
      ]
    },
    writing: {
      task1: {
        register: 'Thư kiến nghị học thuật C1 (Formal Proposal Letter • ≥150 từ • 1/3 điểm)',
        title: 'Đề xuất Khung Minh bạch sử dụng AI cho Luận văn Sau đại học gửi Hội đồng Khoa học',
        promptEn: `You are a postgraduate representative on your university’s Faculty of Social Sciences. Recently, inconsistent departmental rules on generative AI have caused confusion—some supervisors permit grammar-checking tools while others ban all digital editing outright.

Write a formal letter to the Chair of the Academic Senate, Professor Jonathan Wells. In your letter, you should:
• outline the ambiguity postgraduate students currently face;
• propose a three-tier AI transparency guideline distinguishing prohibited drafting from permitted language editing;
• suggest hosting a joint faculty-student workshop to finalize the policy before the next thesis cycle.`,
        outlineVi: [
          'Mở thư: Xác lập tư cách đại diện học viên sau đại học + nêu mục đích đề xuất quy chế AI thống nhất toàn khoa.',
          'Thân thư 1: Nêu hệ lụy của sự thiếu nhất quán (học viên không bản xứ lo bị phạt oan khi dùng công cụ sửa ngữ pháp, gây bất bình đẳng giữa các nhóm hướng dẫn).',
          'Thân thư 2: Đề xuất khung 3 tầng rõ ràng (Tầng 1 cấm AI viết thay luận điểm/số liệu; Tầng 2 cho phép rà soát diễn đạt/định dạng có khai báo; Tầng 3 khuyến khích vấn đáp bảo vệ lập luận) + đề nghị tổ chức tọa đàm thầy-trò chốt văn bản trước kỳ luận văn mới.',
          'Kết thư: Sẵn sàng gửi bản dự thảo chi tiết + Yours sincerely.'
        ],
        phrases: [
          'I am writing in my capacity as postgraduate representative to respectfully propose...',
          'At present, divergent interpretations among supervisors have created considerable anxiety...',
          'To replace ambiguity with fairness, we propose a transparent three-tier framework...',
          'Concurrently, convening a joint faculty-student roundtable prior to the autumn intake...',
          'Should the Senate find this initiative constructive, I would gladly circulate a concise draft.'
        ],
        modelEn: `Dear Professor Wells,

I am writing in my capacity as postgraduate representative for the Faculty of Social Sciences to respectfully propose a unified institutional guideline governing generative AI in thesis preparation.

At present, divergent informal practices among supervisors have created considerable uncertainty. While some advisors encourage non-native researchers to use digital tools strictly for grammatical proofreading, others prohibit any algorithmic assistance altogether—leaving candidates anxious about inadvertent misconduct and unequal standards across research groups.

To replace ambiguity with academic fairness, we recommend adopting a concise three-tier disclosure framework. Tier One would explicitly prohibit delegating conceptual arguments, literature synthesis, or empirical data to automated models. Tier Two would permit declared use of editing tools solely for syntax refinement and bibliography formatting, logged in a mandatory methodology appendix. Tier Three would pair written submissions with brief supervisory oral checkpoints verifying genuine conceptual ownership.

Before finalizing any regulation, convening a joint faculty-student consultation workshop next month would help ensure broad consensus ahead of the upcoming thesis cycle. Should the Senate find this proposal constructive, I would be pleased to submit our preliminary briefing note.

Yours sincerely,
Quang Minh Le`,
        rubricVi: 'Đạt chuẩn C1 (9.0–9.5): Văn phong học thuật chuẩn mực ("in my capacity as", "inadvertent misconduct", "Should the Senate find..."), bố cục chính sách 3 tầng sắc sảo, ~195 từ.'
      },
      task2: {
        essayType: 'Nghị luận Đánh giá C1 (Evaluative Opinion Essay • ≥280 từ • 2/3 điểm)',
        title: 'Liệu việc tự động hóa các tác vụ trí thức có làm xói mòn năng lực tư duy độc lập của con người?',
        promptEn: `As artificial intelligence systems increasingly draft legal memos, diagnose medical scans, and synthesize academic research, some thinkers warn that widespread cognitive automation will gradually weaken humanity’s capacity for deep, independent judgment.

To what extent do you agree or disagree with this warning? Support your argument with nuanced reasoning and concrete examples. Write at least 250 words.`,
        outlineVi: [
          'Mở bài: Đặt vấn đề tự động hóa không chỉ thay thế lao động cơ bắp mà đang tiến vào lãnh địa phán đoán chuyên môn + Luận điểm C1 phân tầng: Đồng tình rằng rủi ro "teo cơ nhận thức" là hoàn toàn có thật nếu sử dụng thụ động, NHƯNG đây là hệ quả của thiết kế quy trình sai lầm chứ không phải định mệnh tất yếu của công nghệ.',
          'Thân bài 1 — Chứng minh nguy cơ có thật (Thiên kiến tự động hóa & đứt gãy đào tạo thế hệ kế cận): Khi chuyên gia mới bỏ qua giai đoạn tự soạn thảo sơ bộ hay tự đọc phim cơ bản, họ mất nền tảng thực hành để nhận ra sai sót tinh vi của máy (ví dụ: thực tập sinh y khoa/luật sư phụ thuộc tóm tắt tự động).',
          'Thân bài 2 — Lý giải vì sao tư duy con người vẫn có thể vươn tầm cao hơn nếu kiểm soát đúng cách: Tách biệt việc tự động hóa thao tác cơ học nhàm chán (tra cứu văn bản, chuẩn hóa dữ liệu) khỏi quyền ra quyết định cốt lõi; áp dụng quy chuẩn "tư duy trước, đối chiếu AI sau" giúp chuyên gia dành băng thông cho đạo đức, chiến lược và sáng tạo liên ngành.',
          'Kết bài: Chốt thông điệp sắc bén — trí tuệ con người chỉ suy yếu khi ta dùng AI làm cái nạng thay thế nỗ lực nền tảng, thay vì dùng nó như đá mài kiểm chứng tư duy.'
        ],
        phrases: [
          'Unlike earlier waves of mechanization that chiefly displaced manual labor,...',
          'I largely concur that uncritical cognitive offloading poses a genuine hazard—yet this erosion is a design choice rather than an inevitability.',
          'Foremost among these hazards is the quiet atrophy of foundational mastery among junior practitioners.',
          'Nevertheless, framing computational assistance and human intellect as zero-sum rivals creates a false dichotomy.',
          'Ultimately, independent judgment withers only when institutions treat fluent automation as a substitute for formative struggle.'
        ],
        modelEn: `Unlike earlier industrial revolutions that primarily automated physical toil, contemporary artificial intelligence reaches directly into domains of analytical synthesis, clinical triage, and legal drafting. I largely concur that uncritical reliance on these tools poses a genuine threat to independent human judgment; nevertheless, intellectual erosion is a preventable failure of institutional design rather than an inevitable consequence of the technology itself.

The warning voiced by cognitive scientists rests on two disturbing mechanisms. Foremost is skill atrophy through premature outsourcing. Professional mastery—whether spotting an atypical shadow on a radiograph or structuring a persuasive legal rebuttal—is forged through thousands of hours of messy, foundational practice. If junior trainees routinely delegate initial research and first drafts to algorithmic assistants, they bypass the formative struggle required to develop diagnostic intuition. Compounding this pipeline problem is automation bias: empirical studies across aviation and medicine show that once software achieves ninety-percent reliability, even seasoned experts unconsciously suspend independent verification, transforming from critical evaluators into passive rubber-stampers blind to subtle algorithmic errors.

Even so, portraying computational power and human discernment as zero-sum rivals creates a false dichotomy. Historically, instruments from nautical chronometers to statistical software liberated scholars from mechanical drudgery, enabling deeper conceptual breakthroughs. Used deliberately as an adversarial sparring partner rather than a ghostwriter, AI can expose blind spots in an argument, surface cross-disciplinary counter-evidence, and free specialists to wrestle with ethical ambiguity and human nuance that statistical models cannot fathom. The decisive safeguard lies in governance: preserving unassisted foundational training, instituting "human-first hypothesis" workflows before revealing algorithmic output, and rewarding rigorous verification over sheer speed.

Ultimately, independent judgment will neither vanish automatically nor survive effortlessly. Protecting human intellectual agency demands redesigning education and professional workflows so that algorithms sharpen—rather than supplant—our capacity to think for ourselves.`,
        rubricVi: 'Đạt chuẩn C1 xuất sắc (9.0–9.5): Tư duy biện chứng sắc bén, dùng thuật ngữ học thuật chính xác ("cognitive offloading", "skill atrophy", "false dichotomy", "adversarial sparring partner"), liên kết đoạn mượt mà không kẽ hở, ~315 từ.'
      }
    },
    speaking: {
      part1: [
        {
          topicEn: 'Let’s talk about research and information habits.',
          questions: [
            { q: 'How do you verify whether an alarming health or science headline online is trustworthy?', sample: 'I immediately trace the claim back to its primary peer-reviewed source or reputable institutional body, checking sample size and whether the headline conflated correlation with causation.' },
            { q: 'Do you find it harder to sustain deep concentration today than five years ago?', sample: 'Candidly, yes—ubiquitous notifications have shortened everyone’s patience for slow reading. Reclaiming deep focus now requires deliberate boundaries like phone-free morning study blocks.' },
            { q: 'What kind of long-form content—books, podcasts, or documentaries—teaches you the most?', sample: 'Well-edited academic podcasts paired with narrative non-fiction books work wonders for me because they unpack complex policy trade-offs rather than reducing issues to polarized slogans.' }
          ]
        },
        {
          topicEn: 'Now, let’s talk about digital ethics.',
          questions: [
            { q: 'Should companies be legally forced to disclose when an advertisement or video was generated by AI?', sample: 'Unquestionably. Transparent provenance labeling protects consumer trust and prevents synthetic media from eroding public confidence in genuine journalism.' },
            { q: 'What aspect of rapid automation excites you most in your own profession?', sample: 'I am most excited by tools that absorb repetitive clerical documentation, returning precious hours to thoughtful human mentorship and direct communication.' },
            { q: 'Do you think schools spend enough time teaching ethical technology use?', sample: 'Not yet. Most curricula still emphasize technical operation—how to code or slide-design—while giving scant attention to data privacy, source verification, and digital empathy.' }
          ]
        }
      ],
      part2: {
        situationEn: 'A university faculty wants to equip its lecturers with practical AI literacy before the new academic year so they can guide students responsibly. Three capacity-building formats are proposed:',
        options: [
          { label: 'Option A', text: 'A hands-on discipline-specific workshop series where lecturers co-design new AI-resilient assessments' },
          { label: 'Option B', text: 'Circulating a sixty-page technical manual written by the IT department' },
          { label: 'Option C', text: 'Purchasing an expensive university-wide AI plagiarism detector license without faculty training' }
        ],
        frameworkVi: [
          'Chọn Option A (Chuỗi tập huấn thực hành theo từng chuyên ngành, nơi giảng viên cùng thiết kế lại hình thức kiểm tra đánh giá thích ứng AI).',
          '2 lợi thế C1: (1) Mỗi ngành học (Y khoa, Kinh tế, Ngôn ngữ) có đặc thù kiểm tra hoàn toàn khác nhau nên thực hành gắn chuyên ngành tạo sản phẩm áp dụng ngay; (2) Chuyển tâm thế giảng viên từ "sợ hãi đối phó" sang "chủ động nâng chuẩn học thuật".',
          'Phản biện B & C: Tài liệu 60 trang khô khan hiếm giảng viên bận rộn nào đọc hết và thiếu thực hành; mua phần mềm dò AI đắt tiền mà không đào tạo gây tỷ lệ báo giả oan sai cho sinh viên và không giải quyết gốc rễ thiết kế đề thi.'
        ],
        modelSpeech: `When preparing university faculty to navigate generative AI responsibly, Option A—a hands-on, discipline-specific workshop series centered on redesigning assessments—stands out as far and away the most transformative investment.

Two strategic considerations justify this choice. First, pedagogical realities vary dramatically across fields: what constitutes ethical AI usage in biostatistics looks entirely different from literary criticism. Discipline-specific workshops enable professors to test live prompts, inspect typical algorithmic blind spots, and walk away with redesigned rubrics ready for Monday’s seminar. Second, collaborative design shifts institutional morale from defensive anxiety toward confident academic leadership.

By contrast, the remaining alternatives fall short upon closer scrutiny. Distributing a sixty-page technical manual from IT ignores how time-strapped lecturers actually learn; dense policy PDFs gather digital dust without interactive practice. Meanwhile, spending scarce budgets exclusively on commercial AI-detection licenses fuels an unwinnable policing arms race—one notorious for false positives against non-native writers while leaving outdated take-home exams untouched.

Ultimately, empowering educators through practical, subject-tailored workshops builds durable pedagogical resilience that no software license can buy.`
      },
      part3: {
        centralTopic: 'Artificial intelligence is redefining the boundaries of skilled professions',
        nodes: {
          top: 'Automates routine analysis & drafting',
          left: 'Elevates demand for ethical judgment',
          right: 'Requires continuous workforce reskilling',
          ownIdea: '[Your own idea] → Threatens traditional entry-level apprenticeships'
        },
        modelSpeech: `Artificial intelligence is no longer confined to factory assembly lines; it is actively redrawing the core responsibilities of medicine, law, engineering, and academia.

First, generative and analytical models swiftly absorb routine data synthesis and boilerplate drafting, dramatically accelerating preliminary research workflows. Second, as technical execution becomes increasingly abundant, the economic and moral premium shifts sharply toward distinctly human discernment—ethical accountability, cross-cultural negotiation, and empathetic client judgment that no statistical system can assume. Third, shortened technological half-lives mean a static university degree can no longer sustain a forty-year career; continuous, employer-supported reskilling becomes mandatory.

Adding a critical dimension of my own, automation disrupts the traditional apprenticeship ladder. Historically, junior analysts honed professional judgment precisely by performing routine drafting and research under senior review; if machines swallow those entry-level tasks wholesale, professions must intentionally invent new mentored simulations to train tomorrow’s senior experts.

In sum, thriving alongside AI demands pairing technological leverage with deliberate investment in human judgment and generational mentorship.`,
        followUps: [
          { q: 'If AI makes a serious diagnostic or financial error, who should bear legal accountability?', sample: 'Accountability must remain anchored in identifiable human and corporate actors—software vendors for transparent validation limits, and deploying institutions for maintaining rigorous human oversight rather than hiding behind "the algorithm decided."' },
          { q: 'Could widespread automation widen global inequality between wealthy nations and developing economies?', sample: 'There is a real risk if compute infrastructure and proprietary models concentrate in a handful of monopolies; however, open-weight models and localized clinical or agricultural tools can also help developing regions leapfrog specialist shortages.' },
          { q: 'Which human abilities should primary schools prioritize today to prepare children for 2040?', sample: 'Deep reading stamina, structured oral persuasion, collaborative problem-framing, and scientific skepticism—timeless intellectual habits that outlast any single software generation.' }
        ]
      }
    }
  },

  // =========================================================================
  // ĐỀ C1-02: Kinh tế Tuần hoàn, An ninh Nguồn nước & Chính sách Thuế Carbon
  // =========================================================================
  {
    id: 'c1-02',
    code: 'Đề C1-02',
    level: 'C1',
    targetBand: '8.5 – 9.5 (Bậc 5)',
    title: 'Kinh tế Tuần hoàn, Quản trị Lưu vực Sông & Chính sách Carbon',
    themeVi: 'Môi trường Toàn cầu & Chính sách Bền vững',
    syllabusNotesVi: [
      'Nghe hiểu C1: Xử lý thuật ngữ chính sách môi trường (Part 1), phân tích vòng đời vật liệu sinh học (Part 2) và bài giảng kinh tế tuần hoàn "Right to Repair" (Part 3).',
      'Đọc hiểu C1: Văn bản ~520 từ về quản trị lưu vực sông xuyên biên giới với đủ dạng câu hỏi phân hóa cao và chèn câu [A][B][C][D].',
      'Viết & Nói C1: Thư góp ý chính sách gửi lãnh đạo Sở Môi trường + Luận Outweigh đánh giá Thuế Carbon; Nói Part 3 Mind-map Kinh tế tuần hoàn.'
    ],
    listening: [
      {
        partLabel: 'Part 1 • Thông báo chính sách (Câu 1–3)',
        recordings: [
          {
            id: 'c102-l1',
            title: 'Announcement 1 — Quy định Trách nhiệm Mở rộng của Nhà sản xuất (EPR)',
            lines: [
              {
                speaker: 'Spokesperson',
                en: 'Under the amended Packaging Sustainability Decree taking effect January 1, beverage manufacturers distributing more than two million bottles annually must either achieve a thirty-percent post-consumer recycled plastic ratio or contribute proportionally to the National Circular Infrastructure Fund. Small artisanal producers below that threshold remain exempt for a three-year transition window.',
                vi: 'Theo Nghị định Bao bì Bền vững sửa đổi có hiệu lực từ 01/01, doanh nghiệp đồ uống phân phối trên 2 triệu chai/năm phải đạt tỷ lệ nhựa tái chế sau tiêu dùng tối thiểu 30% hoặc đóng góp tương ứng vào Quỹ Hạ tầng Tuần hoàn Quốc gia. Các cơ sở thủ công nhỏ dưới ngưỡng này được miễn trong giai đoạn chuyển tiếp 3 năm.'
              }
            ],
            questions: [
              {
                qNum: 1,
                stem: 'Who is temporarily exempt from the January 1 packaging mandate?',
                options: [
                  'All imported luxury beverage brands',
                  'Manufacturers choosing to pay into the infrastructure fund',
                  'Small artisanal producers distributing fewer than two million bottles per year',
                  'Companies operating outside metropolitan centers'
                ],
                answer: 2,
                explainVi: 'Các nhà sản xuất thủ công nhỏ dưới ngưỡng 2 triệu chai/năm được miễn trong giai đoạn chuyển tiếp 3 năm.'
              }
            ]
          },
          {
            id: 'c102-l2',
            title: 'Announcement 2 — Cảnh báo xâm nhập mặn đồng bằng châu thổ',
            lines: [
              {
                speaker: 'Hydrologist',
                en: 'Regional Water Bulletin for Delta Provinces: Driven by low upstream reservoir releases and spring tidal peaks, salinity levels exceeding four grams per liter are forecast to penetrate fifty-five kilometers inland along the eastern estuary between March 14 and March 19. Orchard cooperatives should seal sluice gates before Tuesday noon and rely on stored freshwater canals until Friday evening.',
                vi: 'Bản tin Thủy văn Khu vực Đồng bằng: Do lượng xả hồ thượng nguồn thấp kết hợp triều cường, độ mặn vượt 4 g/lít dự báo xâm nhập sâu 55 km vào cửa sông phía Đông từ 14/03 đến 19/03. Các hợp tác xã vườn cây ăn trái cần đóng cống ngăn mặn trước trưa thứ Ba và sử dụng nguồn nước ngọt trữ trong kênh nội đồng tới tối thứ Sáu.'
              }
            ],
            questions: [
              {
                qNum: 2,
                stem: 'What action are orchard cooperatives instructed to take before Tuesday noon?',
                options: [
                  'Harvest all remaining fruit prematurely',
                  'Close sluice gates to block saltwater intrusion and use stored freshwater',
                  'Pump estuarine water directly into irrigation canals',
                  'Release upstream reservoir reserves immediately'
                ],
                answer: 1,
                explainVi: 'Đóng cống ngăn mặn ("seal sluice gates") trước trưa thứ Ba và dùng nguồn nước ngọt đã trữ sẵn.'
              }
            ]
          },
          {
            id: 'c102-l3',
            title: 'Announcement 3 — Quỹ Hỗ trợ Cải tiến Công nghiệp Xanh',
            lines: [
              {
                speaker: 'Officer',
                en: 'Medium-sized textile mills applying for zero-interest Green Retrofit Loans must submit an accredited third-party energy audit alongside their equipment quotation. Proposals focusing solely on cosmetic rooftop landscaping without measurable wastewater or thermal recovery gains will not advance to committee review.',
                vi: 'Các nhà máy dệt quy mô vừa nộp hồ sơ Vay Cải tạo Xanh lãi suất 0% phải đính kèm kiểm toán năng lượng từ bên thứ ba uy tín cùng báo giá thiết bị. Những đề xuất chỉ tập trung trang trí cây xanh bề mặt mà không chứng minh được hiệu quả thu hồi nhiệt hoặc giảm nước thải sẽ không qua vòng xét duyệt.'
              }
            ],
            questions: [
              {
                qNum: 3,
                stem: 'Why would a textile mill’s loan application be rejected before committee review?',
                options: [
                  'It requests financing for wastewater recycling boilers',
                  'It proposes purely decorative greenery lacking measurable energy or water savings',
                  'It employs fewer than five hundred factory operators',
                  'It submits an energy audit conducted by an independent agency'
                ],
                answer: 1,
                explainVi: 'Hồ sơ chỉ làm cảnh quan trang trí bề nổi ("cosmetic rooftop landscaping") không có chỉ số tiết kiệm nhiệt/nước đo lường được sẽ bị loại.'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 2 • Hội thoại phân tích C1 (Câu 4–7)',
        recordings: [
          {
            id: 'c102-l4',
            title: 'Conversation — Thẩm định bao bì "Phân hủy Sinh học" cho Chuỗi Cà phê',
            lines: [
              {
                speaker: 'Man',
                en: 'Trang, our marketing team wants to replace all plastic iced-coffee cups across forty branches with corn-based PLA "biodegradable" cups next quarter. It sounds like an instant sustainability win, doesn’t it?',
                vi: 'Trang này, đội tiếp thị muốn thay toàn bộ ly nhựa cà phê đá ở 40 chi nhánh bằng ly PLA "phân hủy sinh học" làm từ tinh bột ngô vào quý tới. Nghe giống một thắng lợi bền vững tức thì nhỉ?'
              },
              {
                speaker: 'Woman',
                en: 'Hold on—before we sign a huge supplier contract, let’s check the end-of-life reality. PLA bioplastic only breaks down inside high-temperature industrial composting plants heated above sixty degrees Celsius. Our city doesn’t operate a single industrial composter yet!',
                vi: 'Khoan đã—trước khi ký hợp đồng lớn với nhà cung cấp, hãy xem thực tế cuối vòng đời của nó. Nhựa sinh học PLA chỉ phân hủy trong nhà máy ủ phân công nghiệp nhiệt độ trên 60 độ C. Thành phố mình còn chưa có nhà máy ủ công nghiệp nào!'
              },
              {
                speaker: 'Man',
                en: 'Wait—so if a customer tosses a PLA cup into a regular landfill or ocean, it acts almost like ordinary plastic? Worse, what if people drop it into standard PET recycling bins?',
                vi: 'Khoan—vậy nếu khách vứt ly PLA ra bãi rác thường hay biển thì nó gần như y hệt nhựa thường sao? Tệ hơn, nhỡ người ta bỏ nó vào thùng tái chế nhựa PET tiêu chuẩn thì sao?'
              },
              {
                speaker: 'Woman',
                en: 'It actually contaminates the entire PET recycling batch because they melt at different temperatures! Instead of falling into unintentional greenwashing, let’s launch a reusable stainless-cup deposit system for dine-in and regular office customers, and use mono-material clear PET cups—which local recyclers genuinely buy back—only for true grab-and-go orders.',
                vi: 'Nó thực sự làm hỏng cả mẻ nhựa PET tái chế vì hai loại nóng chảy ở nhiệt độ khác nhau! Thay vì vô tình rơi vào bẫy tẩy xanh, hãy triển khai hệ thống cọc ly thép không gỉ dùng nhiều lần cho khách ngồi tại quán và khách văn phòng quen, còn đơn mang đi thì dùng ly PET đơn chất trong suốt—loại mà cơ sở tái chế địa phương thực sự thu mua lại.'
              }
            ],
            questions: [
              {
                qNum: 4,
                stem: 'Why does Trang warn against adopting corn-based PLA cups right now?',
                options: [
                  'PLA cups leak hot coffee within five minutes',
                  'The city lacks the high-temperature industrial composting plants required to decompose PLA',
                  'Corn-based cups cost less than standard plastic, lowering brand prestige',
                  'Customers dislike transparent cold-drink containers'
                ],
                answer: 1,
                explainVi: 'Nhựa PLA cần nhà máy ủ công nghiệp trên 60°C để phân hủy, trong khi thành phố chưa có cơ sở nào như vậy.'
              },
              {
                qNum: 5,
                stem: 'What hidden damage occurs when PLA bioplastic is mixed into standard PET recycling streams?',
                options: [
                  'It strengthens recycled polyester fibers',
                  'Different melting points cause it to contaminate the entire PET batch',
                  'It dissolves immediately upon touching cold water',
                  'It increases electricity consumption in coffee machines'
                ],
                answer: 1,
                explainVi: 'Nhiệt độ nóng chảy khác biệt khiến PLA làm nhiễm bẩn hỏng cả mẻ tái chế nhựa PET.'
              },
              {
                qNum: 6,
                stem: 'What dual solution does Trang recommend instead?',
                options: [
                  'Banning all takeaway iced beverages permanently',
                  'A reusable cup deposit scheme for dine-in/regulars paired with genuinely recyclable mono-material PET for takeaway',
                  'Importing private industrial composters for each café kitchen',
                  'Switching entirely to wax-coated paper cartons'
                ],
                answer: 1,
                explainVi: 'Kết hợp ly thép đặt cọc tái sử dụng cho khách ngồi quán/khách quen + ly PET đơn chất tái chế thực sự được cho đơn mang đi.'
              },
              {
                qNum: 7,
                stem: 'What underlying principle guides Trang’s environmental reasoning?',
                options: [
                  'Selecting materials based on real local waste-management infrastructure rather than marketing labels',
                  'Always choosing whichever material carries the lowest purchase price',
                  'Copying packaging trends from overseas capitals blindly',
                  'Eliminating cold beverages during summer months'
                ],
                answer: 0,
                explainVi: 'Tư duy hệ thống chuẩn C1: đánh giá vật liệu dựa trên hạ tầng xử lý rác thực tế tại địa phương thay vì nhãn mác tiếp thị.'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 3 • Bài giảng Kinh tế Tuần hoàn C1 (Câu 8–12)',
        recordings: [
          {
            id: 'c102-l5',
            title: 'Lecture — Từ "Khai thác – Vứt bỏ" đến "Quyền Được Sửa chữa" (Right to Repair)',
            lines: [
              {
                speaker: 'Professor',
                en: 'Conventional recycling often receives celebratory headlines, yet industrial ecologists rank it near the bottom of the circular hierarchy. Melting down a two-year-old smartphone to recover traces of gold and cobalt destroys ninety-five percent of the precision manufacturing energy embedded in its microchips and glass display.',
                vi: 'Tái chế thông thường thường được tung hô trên báo chí, nhưng các nhà sinh thái công nghiệp lại xếp nó gần đáy thang bậc kinh tế tuần hoàn. Nung chảy một chiếc điện thoại mới dùng 2 năm để thu hồi chút vàng và coban đã phá hủy tới 95% năng lượng chế tạo tinh vi kết tinh trong vi mạch và màn hình.'
              },
              {
                speaker: 'Professor',
                en: 'Far superior is extending product lifespan through modular design and "Right to Repair" legislation. Over the past fifteen years, many electronics makers glued batteries shut, introduced proprietary star-shaped screws, and serialized replacement screens so independent repair shops could not restore a cracked phone without manufacturer software locks.',
                vi: 'Vượt trội hơn nhiều là kéo dài vòng đời sản phẩm thông qua thiết kế mô-đun và luật "Quyền được sửa chữa". Suốt 15 năm qua, nhiều hãng điện tử dán keo chết pin, dùng ốc vít độc quyền và khóa mã sê-ri màn hình khiến thợ sửa độc lập không thể thay linh kiện nếu thiếu khóa phần mềm của hãng.'
              },
              {
                speaker: 'Professor',
                en: 'New European repairability directives are reversing that planned obsolescence: mandating user-replaceable batteries, seven-year spare-parts availability, and a visible 1-to-10 Repairability Index printed beside retail price tags. Critics predicted modular phones would grow clunky or unprofitable; instead, pioneering brands are discovering that durable, repairable hardware commands fierce customer loyalty and higher resale value.',
                vi: 'Các chỉ thị mới của châu Âu về khả năng sửa chữa đang đảo ngược sự lỗi thời có chủ đích này: bắt buộc pin thay thế được, sẵn linh kiện trong 7 năm và in chỉ số dễ sửa thang 1–10 ngay cạnh bảng giá. Giới phản biện từng dự đoán điện thoại mô-đun sẽ thô kệch hoặc kém lãi; ngược lại, các hãng tiên phong phát hiện phần cứng bền bỉ dễ sửa tạo lòng trung thành mãnh liệt và giá trị bán lại cao hơn.'
              }
            ],
            questions: [
              {
                qNum: 8,
                stem: 'Why do industrial ecologists rank material recycling lower than lifespan extension?',
                options: [
                  'Gold and cobalt cannot be extracted from discarded phones',
                  'Smelting intact electronics wastes the vast precision energy invested during manufacturing',
                  'Consumers refuse to drop old phones at recycling centers',
                  'Recycled metals corrode faster than mined ores'
                ],
                answer: 1,
                explainVi: 'Nung chảy phá hủy tới 95% năng lượng chế tạo chính xác đã đầu tư vào vi mạch và màn hình.'
              },
              {
                qNum: 9,
                stem: 'Which tactic have electronics manufacturers used to obstruct independent repairs?',
                options: [
                  'Publishing open-source repair manuals online',
                  'Gluing batteries shut and software-locking serialized replacement parts',
                  'Offering seven-year free warranty extensions',
                  'Standardizing screws across all laptop models'
                ],
                answer: 1,
                explainVi: 'Dán keo chết pin, dùng ốc độc quyền và khóa phần mềm linh kiện thay thế theo số sê-ri.'
              },
              {
                qNum: 10,
                stem: 'What information does the European Repairability Index give shoppers at the point of purchase?',
                options: [
                  'The exact country where raw lithium was mined',
                  'A visible 1-to-10 score showing how easily a device can be repaired',
                  'A list of local recycling factories accepting plastic cases',
                  'The device’s expected Wi-Fi download speed'
                ],
                answer: 1,
                explainVi: 'Thang điểm 1–10 in rõ ngay cạnh giá bán cho biết mức độ dễ sửa chữa của thiết bị.'
              },
              {
                qNum: 11,
                stem: 'How have real market outcomes contradicted critics of modular, repairable electronics?',
                options: [
                  'Modular phones proved completely waterproof without batteries',
                  'Durable, repairable devices earned stronger brand loyalty and higher resale values',
                  'Independent repair shops went out of business across Europe',
                  'Retail prices dropped to zero within two years'
                ],
                answer: 1,
                explainVi: 'Trái với dự đoán thô kệch/kém lời, phần cứng bền dễ sửa mang lại lòng trung thành khách hàng cao và giá bán lại tốt hơn.'
              },
              {
                qNum: 12,
                stem: 'What is the overarching thesis of the lecture?',
                options: [
                  'Consumers should recycle smartphones every twelve months',
                  'Prioritizing repairability and longevity beats end-of-life recycling in a true circular economy',
                  'Proprietary screws are essential for electrical safety',
                  'Software updates cause more pollution than hardware manufacturing'
                ],
                answer: 1,
                explainVi: 'Trọng tâm kinh tế tuần hoàn thực chất nằm ở kéo dài vòng đời và khả năng sửa chữa, ưu việt hơn hẳn việc chỉ tái chế cuối vòng đời.'
              }
            ]
          }
        ]
      }
    ],
    reading: {
      title: 'Shared Waters, Divergent Claims: Governing Transboundary River Basins Under Climate Stress',
      topicVi: 'An ninh Nguồn nước & Ngoại giao Môi trường',
      wordCount: 530,
      passageHtml: `
        <p><span class="para-tag">[1]</span> Nearly half of Earth’s land surface lies within river basins shared by two or more sovereign states—from the Nile and the Danube to the Mekong. For millennia, seasonal flood pulses carried both life-sustaining irrigation water and mineral-rich alluvial sediment downstream without regard for cartographic borders. <mark class="ev-mark" data-ev="c102r1">Today, however, intensifying monsoon erraticism and surging hydropower ambitions have turned transboundary hydrology into one of the twenty-first century’s most delicate diplomatic arenas.</mark></p>

        <p><span class="para-tag">[2]</span> The core structural asymmetry of river politics is starkly geographic. <mark class="ev-mark" data-ev="c102r2">Upstream nations control headwater dams capable of storing dry-season runoff to generate low-carbon electricity, whereas downstream deltas depend on unobstructed seasonal surges to flush coastal salinity, replenish rice-paddy silt, and sustain migratory freshwater fisheries.</mark> <mark class="ev-mark" data-ev="c102r3">When upstream storage reservoirs trap coarse sediment behind concrete walls, downstream riverbanks experience accelerated erosion—often dubbed "hungry water"—even if total annual water volume appears unchanged on paper.</mark></p>

        <p><span class="para-tag">[3]</span> Early water treaties frequently failed because <mark class="ev-mark" data-ev="c102r4">they</mark> treated river flow as a fixed, predictable pie to be divided into rigid cubic-meter quotas. <span class="ins-marker">[A]</span> <mark class="ev-mark" data-ev="c102r5">Drafted during twentieth-century climatic baselines, such static allocations collapse during multi-year droughts when the river physically carries thirty percent less water than promised.</mark> <span class="ins-marker">[B]</span> <mark class="ev-mark" data-ev="c102r6">Contemporary water diplomacy instead pivots from "water-sharing" toward "benefit-sharing": reframing the basin as an integrated regional system where upstream power grids, downstream agricultural exports, and joint flood forecasting create reciprocal incentives.</mark> <span class="ins-marker">[C]</span> Under such arrangements, downstream economies might co-finance solar-and-wind parks upstream so reservoir operators face less pressure to hold back critical dry-season flows. <span class="ins-marker">[D]</span></p>

        <p><span class="para-tag">[4]</span> Equally transformative is real-time hydrological transparency. <mark class="ev-mark" data-ev="c102r7">Historically, mistrust festered whenever sudden downstream water drops occurred without explanation, fueling public rumors of deliberate withholding.</mark> Open-access satellite altimetry paired with automated basin-wide sensor networks now allows independent scientists across every riparian state to track reservoir storage, rainfall anomalies, and sediment flux virtually overnight—replacing speculative accusation with shared <mark class="ev-mark" data-ev="c102r8">empirical</mark> baselines.</p>

        <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="c102r9">Skeptical commentators often forecast imminent "water wars," yet historical diplomatic archives tell a far more nuanced story: over the past seventy years, cooperative basin accords have vastly outnumbered armed river disputes.</mark> <mark class="ev-mark" data-ev="c102r10">Water’s irreplaceable nature makes unilateral breakdown mutually ruinous, creating powerful pressure for adaptive treaties that adjust quotas dynamically to climate reality while protecting the ecological pulse of entire deltas.</mark></p>
      `,
      questions: [
        {
          id: 'c102r1', qNum: 1, type: 'Detail',
          stem: 'What two forces have recently heightened diplomatic sensitivity around shared river basins (paragraph 1)?',
          options: [
            'Declining international shipping and falling global rice demand',
            'Unpredictable monsoon patterns alongside expanding hydropower dam development',
            'Outdated cartographic maps and coastal tourism expansion',
            'Shortages of concrete needed for urban bridges'
          ],
          answer: 1, evidenceId: 'c102r1',
          explainVi: '"intensifying monsoon erraticism and surging hydropower ambitions" = mưa gió mùa thất thường kết hợp tham vọng thủy điện gia tăng.'
        },
        {
          id: 'c102r2', qNum: 2, type: 'Detail',
          stem: 'What geographical imbalance shapes upstream-downstream river negotiations in paragraph 2?',
          options: [
            'Downstream countries control the mountain snowpack while upstream states manage ocean tides',
            'Upstream states regulate dam storage for power while downstream deltas need natural pulses to curb salinity and feed fisheries',
            'Upstream regions experience severe coastal saltwater intrusion',
            'Downstream nations generate more hydroelectricity than mountainous territories'
          ],
          answer: 1, evidenceId: 'c102r2',
          explainVi: 'Thượng nguồn nắm đập tích nước phát điện; hạ lưu phụ thuộc dòng chảy mùa tự nhiên để đẩy mặn, bồi phù sa và duy trì cá di cư.'
        },
        {
          id: 'c102r3', qNum: 3, type: 'Inference',
          stem: 'What does the phenomenon of "hungry water" in paragraph 2 demonstrate?',
          options: [
            'Measuring total annual water volume alone masks destructive riverbank erosion caused by trapped sediment',
            'Downstream farms consume too much water during winter frost',
            'Concrete dams dissolve mineral silt into toxic salt',
            'Fish populations grow faster when rivers carry zero silt'
          ],
          answer: 0, evidenceId: 'c102r3',
          explainVi: 'Dù tổng lượng nước hằng năm trên giấy không đổi, nước bị chặn mất phù sa trở thành "nước đói" gây xói lở bờ sông hạ lưu nghiêm trọng.'
        },
        {
          id: 'c102r4', qNum: 4, type: 'Reference',
          stem: 'The word "they" in paragraph 3 refers to ______.',
          options: ['rigid quotas', 'early water treaties', 'multi-year droughts', 'agricultural exports'],
          answer: 1, evidenceId: 'c102r4',
          explainVi: '"Early water treaties frequently failed because they treated river flow as a fixed, predictable pie..."'
        },
        {
          id: 'c102r5', qNum: 5, type: 'Detail',
          stem: 'Why do twentieth-century static water-quota treaties break down under modern climate change?',
          options: [
            'They prohibit building wind turbines near mountain borders',
            'Rigid cubic-meter promises become physically impossible to fulfill during prolonged droughts',
            'They omitted navigation rights for cargo barges',
            'Satellite sensors were unavailable to measure river depth'
          ],
          answer: 1, evidenceId: 'c102r5',
          explainVi: 'Hạn ngạch mét khối cố định sụp đổ khi hạn hán kéo dài làm lưu lượng sông thực tế hụt 30% so với cam kết cứng.'
        },
        {
          id: 'c102r6', qNum: 6, type: 'Insertion',
          stem: 'In which position — [A], [B], [C], or [D] — in paragraph 3 would the following sentence best fit?\n"When scarcity hits, rigid numerical commitments pit neighbors against one another in zero-sum standoffs."',
          options: ['[A]', '[B]', '[C]', '[D]'],
          answer: 1, evidenceId: 'c102r6',
          explainVi: 'Tại vị trí [B], câu trước giải thích hạn hán làm sụp đổ hạn ngạch cứng; câu chèn chỉ hệ quả bế tắc "zero-sum standoffs", mở đường cho bước ngoặt "instead pivots from water-sharing toward benefit-sharing" ngay sau [B].'
        },
        {
          id: 'c102r7', qNum: 7, type: 'Detail',
          stem: 'How do open satellite altimetry and basin sensor networks improve regional trust (paragraph 4)?',
          options: [
            'They automatically open upstream dam gates during droughts',
            'They replace rumor and suspicion with shared, real-time scientific data visible to all states',
            'They predict exact international rice prices one year ahead',
            'They eliminate the need for diplomatic meetings altogether'
          ],
          answer: 1, evidenceId: 'c102r7',
          explainVi: 'Minh bạch dữ liệu thời gian thực giúp thay thế tin đồn/nghi kỵ bằng nền tảng bằng chứng thực nghiệm dùng chung.'
        },
        {
          id: 'c102r8', qNum: 8, type: 'Vocab',
          stem: 'The word "empirical" in paragraph 4 is closest in meaning to ______.',
          options: ['observed and evidence-based', 'secretive and political', 'hypothetical and unverified', 'ancient and traditional'],
          answer: 0, evidenceId: 'c102r8',
          explainVi: '"Empirical baselines" = chuẩn cơ sở thực nghiệm dựa trên dữ liệu quan trắc đo đạc thực tế.'
        },
        {
          id: 'c102r9', qNum: 9, type: 'Attitude',
          stem: 'What is the author’s response to commentators predicting inevitable "water wars" in paragraph 5?',
          options: [
            'Full agreement that armed river conflicts have already overtaken diplomacy',
            'Measured skepticism grounded in seventy years of historical evidence favoring cooperation',
            'Dismissal of climate change as a factor in river management',
            'Criticism of downstream farmers for demanding too much water'
          ],
          answer: 1, evidenceId: 'c102r9',
          explainVi: 'Tác giả phản bác có cơ sở bằng lịch sử 70 năm cho thấy các hiệp định hợp tác vượt xa xung đột vũ trang.'
        },
        {
          id: 'c102r10', qNum: 10, type: 'Main Idea',
          stem: 'Which approach does the author advocate for future transboundary river governance?',
          options: [
            'Enforcing rigid twentieth-century cubic-meter quotas through military sanctions',
            'Adaptive benefit-sharing treaties backed by transparent data and ecological protection',
            'Halting all renewable energy projects across mountainous borderlands',
            'Allowing each state to manage its river segment independently without sharing data'
          ],
          answer: 1, evidenceId: 'c102r10',
          explainVi: 'Kết bài chốt giải pháp: hiệp ước thích ứng chia sẻ lợi ích, minh bạch dữ liệu và bảo vệ nhịp sinh thái toàn châu thổ.'
        }
      ]
    },
    writing: {
      task1: {
        register: 'Thư góp ý chính sách C1 (Formal Policy Consultation Email • ≥150 từ • 1/3 điểm)',
        title: 'Góp ý Dự thảo Quy chế Phân loại Rác Doanh nghiệp gửi Sở Tài nguyên & Môi trường',
        promptEn: `Your municipal Department of Environment has invited local business associations to comment on a draft regulation requiring offices and restaurants to sort waste into four categories starting next year, backed by immediate heavy fines.

Write a formal letter to the Director of the Department of Environment. In your letter, you should:
• endorse the environmental objective of the draft regulation;
• highlight two practical hurdles small businesses face (synchronized collection trucks and staff training);
• propose a phased rollout pairing six months of technical guidance with fee discounts for compliant firms.`,
        outlineVi: [
          'Mở thư: Viết với tư cách đại diện hiệp hội doanh nghiệp vừa & nhỏ hưởng ứng vòng tham vấn dự thảo quy chế phân loại rác 4 nhóm.',
          'Thân thư 1: Khẳng định đồng thuận mục tiêu giảm rác chôn lấp, nhưng chỉ rõ 2 nút thắt thực thi (xe thu gom phân khoang chưa đồng bộ dễ làm mất niềm tin + nhà hàng nhỏ thiếu hướng dẫn trực quan/không gian lưu chứa).',
          'Thân thư 2: Kiến nghị lộ trình 2 giai đoạn (6 tháng hướng dẫn kỹ thuật + miễn/giảm phí thu gom cho đơn vị phân loại chuẩn trước khi áp chế tài phạt).',
          'Kết thư: Sẵn sàng phối hợp thí điểm tại 1 phường trung tâm + Yours faithfully.'
        ],
        phrases: [
          'We write on behalf of our local small-business association in response to your public consultation on...',
          'At the outset, our members wholeheartedly endorse the city’s commitment to...',
          'To ensure the decree achieves durable compliance rather than administrative friction, two operational realities warrant attention.',
          'Accordingly, we respectfully advocate a phased rollout combining...',
          'We would welcome the opportunity to partner on a pilot ward trial prior to city-wide enforcement.'
        ],
        modelEn: `Dear Director of the Department of Environment,

We are writing on behalf of the Municipal Small Enterprise Association in response to your public consultation on the draft regulation mandating four-stream commercial waste sorting next year. At the outset, our members wholeheartedly endorse the city’s ambition to divert recyclables and organic matter from overstretched landfills.

To ensure this decree achieves lasting behavioral change rather than unintended frustration, two practical hurdles merit close attention. First, business owners need ironclad assurance that municipal collection fleets will operate dedicated compartmentalized trucks; nothing erodes civic compliance faster than watching carefully sorted bags recombined at the curb. Second, compact neighborhood eateries often lack storage corners and clear bilingual pictograms to train rotating part-time staff effectively.

Accordingly, we respectfully propose a phased implementation schedule. Introducing a six-month advisory grace period—supported by standardized bin signage and a twenty-percent waste-fee rebate for audited compliant firms—would build genuine momentum before financial penalties take effect. Our association would gladly coordinate a ninety-day pilot across District 1 to help refine collection logistics.

Thank you for welcoming stakeholder input on this vital urban reform.

Yours faithfully,
Minh Anh Nguyen
Executive Secretary, Municipal Small Enterprise Association`,
        rubricVi: 'Đạt chuẩn C1 (9.0–9.5): Văn phong chính sách chững chạc, lập luận thuyết phục chạm đúng tâm lý tuân thủ thực tiễn ("nothing erodes civic compliance faster than..."), ~205 từ.'
      },
      task2: {
        essayType: 'Lợi ích & Bất cập C1 (Advantages/Disadvantages Outweigh • ≥280 từ • 2/3 điểm)',
        title: 'Đánh thuế Carbon lên ngành Hàng không và Thời trang nhanh: Lợi ích có vượt trội hơn Bất cập?',
        promptEn: `To accelerate emission cuts, several economists advocate levying substantial carbon taxes on high-emission consumer industries such as commercial aviation and fast fashion.

Do the environmental and economic advantages of imposing carbon taxes on these industries outweigh the potential social disadvantages? Write at least 250 words.`,
        outlineVi: [
          'Mở bài: Nêu đề xuất đánh thuế carbon vào hai ngành phát thải lớn là hàng không & thời trang nhanh + Nêu rõ quan điểm: Lợi ích dài hạn hoàn toàn vượt trội NẾU nguồn thu thuế được hoàn trả công bằng (revenue-recycling / carbon dividend) để bảo vệ nhóm thu nhập thấp.',
          'Thân bài 1 — Phân tích mặt bất cập xã hội có thật (Disadvantages): Rủi ro mang tính lũy thoái (regressive impact) làm tăng giá quần áo cơ bản của gia đình thu nhập thấp, tăng chi phí vé bay thăm thân của lao động xa quê và gây sức ép việc làm tạm thời tại nhà máy gia công dệt may.',
          'Thân bài 2 — Chứng minh lợi ích vượt trội và cách hóa giải bất cập (Why Advantages Outweigh): Đưa chi phí ngoại ứng môi trường vào đúng giá bán (internalize externalities), buộc doanh nghiệp đầu tư nhiên liệu hàng không bền vững (SAF) và sợi dệt tuần hoàn; đồng thời dùng chính nguồn thu thuế trợ giá tàu hỏa tốc độ cao, đào tạo lại công nhân và hoàn thuế trực tiếp cho hộ thu nhập thấp.',
          'Kết bài: Khẳng định cái giá của việc KHÔNG hành động trước biến đổi khí hậu còn nặng nề và bất công hơn rất nhiều so với một sắc thuế carbon thiết kế công bằng.'
        ],
        phrases: [
          'Pricing greenhouse emissions directly in consumer markets has emerged as a cornerstone of climate economics.',
          'While poorly designed environmental levies risk straining modest households, I contend that well-structured carbon taxes deliver advantages that decisively outweigh their drawbacks.',
          'Critics legitimately highlight the regressive danger of higher retail prices...',
          'Crucially, however, these social side effects are not inherent flaws of carbon pricing; they stem from how revenues are spent.',
          'On balance, pricing carbon accurately—paired with equitable revenue recycling—offers far greater long-term gains...'
        ],
        modelEn: `As voluntary corporate climate pledges repeatedly fall short of international temperature targets, economists increasingly propose levying carbon taxes on emission-intensive sectors such as commercial aviation and fast fashion. Although poorly designed consumption taxes risk imposing unfair burdens on modest households, I contend that the ecological and innovative dividends of carbon pricing substantially outweigh its social drawbacks—provided revenues are recycled equitably.

Admittedly, the social objections deserve serious scrutiny. Consumption levies tend to operate regressively: raising the price of inexpensive garments hits lower-income families far harder as a percentage of earnings than affluent shoppers. Similarly, higher airfares could disproportionately penalize migrant workers visiting distant relatives, while rapid demand shifts in fast fashion might temporarily disrupt employment in export-oriented garment hubs if no transition support exists. Dismissing these livelihood anxieties risks provoking fierce public backlash against climate policy altogether.

Nevertheless, these drawbacks are solvable design challenges rather than fatal flaws, whereas the benefits of pricing pollution accurately are profound and irreplaceable. Currently, ultra-cheap short-haul flights and disposable garments thrive precisely because their retail prices omit the colossal public costs of extreme heatwaves, coastal flooding, and textile landfill pollution. Internalizing those environmental externalities immediately alters corporate incentives, making sustainable aviation fuels, electrified regional rail, and durable circular textiles financially competitive overnight. Equally vital, governments can neutralize regressive impacts through "fee-and-dividend" architecture—rebating a fixed share of carbon revenues directly to lower-income households while channeling the remainder into worker reskilling and affordable high-speed rail alternatives.

On balance, the hidden economic toll of unchecked climate instability is vastly more regressive than a transparent carbon tax. When anchored in equitable revenue redistribution, taxing high-emission industries yields transformative environmental and economic gains that decisively eclipse its transitional costs.`,
        rubricVi: 'Đạt chuẩn C1 xuất sắc (9.0–9.5): Giải quyết bài toán kinh tế - công bằng xã hội cực kỳ thuyết phục bằng cơ chế "fee-and-dividend" (thuế gắn hoàn trả công bằng), từ vựng học thuật tinh xác, ~310 từ.'
      }
    },
    speaking: {
      part1: [
        {
          topicEn: 'Let’s talk about sustainable consumption.',
          questions: [
            { q: 'Have you changed any everyday shopping habits in recent years for environmental reasons?', sample: 'Yes, I stopped buying trend-driven fast-fashion garments and instead invest in fewer, well-stitched linen and cotton pieces that last five years rather than a single season.' },
            { q: 'Do you think individuals or large corporations carry greater responsibility for cutting pollution?', sample: 'Both matter, yet corporations and regulators carry decisive systemic leverage—redesigning packaging and clean power grids achieves in one year what individual goodwill takes decades to reach.' },
            { q: 'Would you be willing to repair an aging phone or laptop rather than upgrade to the latest model?', sample: 'Gladly, provided spare batteries and honest repair shops are accessible. Most modern devices remain plenty fast for five years once a fresh battery is installed.' }
          ]
        },
        {
          topicEn: 'Now, let’s talk about water and rivers.',
          questions: [
            { q: 'How important are rivers or lakes to the identity of cities in Vietnam?', sample: 'They sit at the very soul of Vietnamese urban identity—from the Red River shaping Hanoi’s history to the Perfume River giving Hue its poetic calm and seasonal rhythm.' },
            { q: 'Do citizens in your city conserve fresh water conscientiously?', sample: 'Awareness is higher during dry summers, yet low utility tariffs mean many urban households still underestimate how vulnerable our river deltas are to drought and salinity.' },
            { q: 'What simple policy could encourage buildings to save water?', sample: 'Requiring dual-flush fixtures and rainwater capture for garden irrigation in all newly licensed apartment towers would conserve millions of cubic meters effortlessly.' }
          ]
        }
      ],
      part2: {
        situationEn: 'A coastal province has been awarded a regional climate-adaptation grant and must select one flagship public project for the next two years:',
        options: [
          { label: 'Option A', text: 'Restoring 400 hectares of coastal mangrove forest alongside eco-aquaculture training for local fishers' },
          { label: 'Option B', text: 'Building a massive concrete sea promenade lined with luxury souvenir shops' },
          { label: 'Option C', text: 'Funding a week-long international music festival to raise climate awareness' }
        ],
        frameworkVi: [
          'Chọn Option A (Phục hồi 400 ha rừng ngập mặn ven biển kết hợp đào tạo nuôi trồng thủy sản sinh thái cho ngư dân địa phương).',
          '2 lợi ích C1: (1) Hạ tầng tự nhiên sống (nature-based defense) vừa cắt sóng bão, chống xói lở bờ biển vừa hấp thụ "carbon xanh" gấp nhiều lần rừng cạn; (2) Gắn bảo tồn với sinh kế thủy sản bền vững giúp chính cộng đồng ngư dân trở thành người giữ rừng lâu dài.',
          'Phản biện B & C: Kè bê tông kết hợp dãy ki-ốt thương mại vừa phá hủy hệ sinh thái bãi triều, tốn chi phí duy tu trước nước biển dâng; lễ hội âm nhạc 1 tuần tạo tiếng vang ngắn ngủi, thậm chí phát sinh rác thải sự kiện mà không bảo vệ nổi một mét bờ biển.'
        ],
        modelSpeech: `When investing a scarce climate-adaptation grant in a vulnerable coastal province, Option A—restoring four hundred hectares of mangroves paired with eco-aquaculture training—clearly delivers the highest ecological and socioeconomic return.

Two strategic advantages make this nature-based solution superior. First, mature mangroves act as living storm barriers, dissipating typhoon wave energy and trapping coastal sediment far more adaptively than rigid walls while sequestering remarkable volumes of "blue carbon." Second, coupling restoration with sustainable shrimp-and-crab aquaculture ensures local fishing families earn tangible livelihoods from healthy forests, turning residents into committed lifelong stewards.

By contrast, the remaining proposals miss the core mandate of climate resilience. Pouring concrete into a luxury commercial promenade destroys vital tidal habitats and demands perpetual maintenance as sea levels rise, benefiting retail developers rather than exposed villages. Meanwhile, a week-long music festival generates brief headlines—along with significant travel emissions—without shielding a single kilometer of coastline from next monsoon’s storm surge.

Consequently, restoring mangroves while empowering coastal fishers represents the most farsighted and equitable use of public funds.`
      },
      part3: {
        centralTopic: 'Transitioning to a circular economy is essential for sustainable prosperity',
        nodes: {
          top: 'Reduces raw material depletion',
          left: 'Cuts industrial waste & emissions',
          right: 'Sparks repair & green-design jobs',
          ownIdea: '[Your own idea] → Shields economies from supply-chain shocks'
        },
        modelSpeech: `Replacing our centuries-old "take-make-dispose" industrial model with a circular economy is no longer a niche environmental ideal; it is becoming a cornerstone of long-term economic resilience.

First, designing products for durability, modular repair, and closed-loop remanufacturing slows the depletion of finite minerals such as lithium, copper, and rare earths. Second, keeping textiles, metals, and construction materials circulating at high value slashes landfill overflow and cuts the carbon emissions embedded in mining and smelting virgin resources. Third, far from stifling enterprise, circularity creates skilled local employment across diagnostics, refurbishment, and sustainable industrial design—jobs that cannot easily be offshored.

To expand the map with an economic insight of my own, circular supply chains insulate domestic manufacturers from volatile global commodity shocks. Reclaiming materials locally reduces vulnerability whenever geopolitical disruptions spike raw import prices.

Taken together, embedding circular principles into regulation and product design aligns ecological stewardship directly with industrial competitiveness.`,
        followUps: [
          { q: 'Why do many businesses still resist designing longer-lasting, repairable products?', sample: 'Legacy retail revenue models rely on high-volume replacement sales; shifting toward durability requires innovating business models such as paid maintenance plans, certified refurbishment, or leasing.' },
          { q: 'Can developing economies afford to adopt circular standards without slowing industrial growth?', sample: 'Yes—developing nations already possess vibrant informal repair cultures; formalizing repair skills and leapfrogging directly into modular clean manufacturing avoids costly cleanup liabilities later.' },
          { q: 'How can consumers tell the difference between genuine circular brands and greenwashing?', sample: 'Look past vague leaf logos and check concrete commitments: length of spare-parts warranties, independent lifecycle audits, and transparent take-back repair programs.' }
        ]
      }
    }
  },

  // =========================================================================
  // ĐỀ C1-03: Già hóa Dân số, Dự trữ Nhận thức & Sức khỏe Tinh thần Đô thị
  // =========================================================================
  {
    id: 'c1-03',
    code: 'Đề C1-03',
    level: 'C1',
    targetBand: '8.5 – 10.0 (Bậc 5)',
    title: 'Già hóa Dân số, Dự trữ Nhận thức & Tái thiết Y tế Dự phòng',
    themeVi: 'Y học, Nhân khẩu học & Xã hội Đô thị',
    syllabusNotesVi: [
      'Nghe hiểu C1: Nắm chi tiết nghiên cứu thử nghiệm lâm sàng (Part 1), thiết kế đô thị thân thiện người cao tuổi (Part 2) và bài giảng khoa học thần kinh "Cognitive Reserve" (Part 3).',
      'Đọc hiểu C1: Văn bản ~525 từ về chuyển dịch từ "tuổi thọ sinh học" (lifespan) sang "tuổi thọ khỏe mạnh" (healthspan) với câu hỏi phân tích sâu.',
      'Viết & Nói C1: Thư mời Giáo sư quốc tế làm diễn giả chính (Formal Invitation) + Luận Causes & Solutions về Cô đơn Đô thị; Nói Part 3 Mind-map Thích ứng Già hóa Dân số.'
    ],
    listening: [
      {
        partLabel: 'Part 1 • Thông báo Y tế & Cộng đồng (Câu 1–3)',
        recordings: [
          {
            id: 'c103-l1',
            title: 'Announcement 1 — Tuyển tình nguyện viên nghiên cứu Sức khỏe Não bộ',
            lines: [
              {
                speaker: 'Researcher',
                en: 'The Institute of Healthy Aging is recruiting bilingual adults aged sixty to seventy-five for a twelve-month memory and walking study. Eligible volunteers must be free of diagnosed neurological disorders and willing to attend quarterly ninety-minute cognitive assessments. Transportation vouchers and complimentary lipid screenings are provided, though no direct cash honorarium is offered.',
                vi: 'Viện Lão hóa Khỏe mạnh đang tuyển người trưởng thành song ngữ từ 60–75 tuổi tham gia nghiên cứu 12 tháng về trí nhớ và vận động đi bộ. Tình nguyện viên đủ điều kiện phải không mắc bệnh lý thần kinh đã chẩn đoán và sẵn sàng dự các buổi đánh giá nhận thức 90 phút mỗi quý. Viện cấp phiếu đi lại và xét nghiệm mỡ máu miễn phí, nhưng không chi trả thù lao tiền mặt trực tiếp.'
              }
            ],
            questions: [
              {
                qNum: 1,
                stem: 'What will participants in the twelve-month aging study receive?',
                options: [
                  'A monthly cash stipend of two million dong',
                  'Travel vouchers and free blood-lipid health checks',
                  'Prescription memory supplements',
                  'Free home-nursing visits twice a week'
                ],
                answer: 1,
                explainVi: 'Cấp phiếu di chuyển và xét nghiệm mỡ máu miễn phí ("Transportation vouchers and complimentary lipid screenings"), không có tiền mặt trực tiếp.'
              }
            ]
          },
          {
            id: 'c103-l2',
            title: 'Announcement 2 — Mở rộng mô hình Trạm Y tế Gia đình',
            lines: [
              {
                speaker: 'Official',
                en: 'Starting next quarter, residents registered with Ward Health Clinics may renew chronic hypertension and diabetes prescriptions electronically following a brief video check-in, provided their quarterly blood-pressure readings remain stable. Patients experiencing new symptoms or requiring dosage adjustments must still schedule an in-person consultation.',
                vi: 'Từ quý tới, cư dân đăng ký tại Trạm Y tế Phường có thể gia hạn đơn thuốc tăng huyết áp và tiểu đường mạn tính qua hệ thống điện tử sau cuộc kiểm tra video ngắn, với điều kiện chỉ số huyết áp hằng quý ổn định. Bệnh nhân xuất hiện triệu chứng mới hoặc cần chỉnh liều vẫn phải đặt lịch khám trực tiếp.'
              }
            ],
            questions: [
              {
                qNum: 2,
                stem: 'When is an in-person clinic visit still mandatory under the new telehealth system?',
                options: [
                  'Every time a patient needs a routine blood-pressure refill',
                  'Whenever a patient develops new symptoms or needs medication doses altered',
                  'Only for citizens under forty years old',
                  'Whenever the pharmacy runs out of printed paper receipts'
                ],
                answer: 1,
                explainVi: '"Patients experiencing new symptoms or requiring dosage adjustments must still schedule an in-person consultation."'
              }
            ]
          },
          {
            id: 'c103-l3',
            title: 'Announcement 3 — Lịch trình Trung tâm Học tập Thế hệ Vàng',
            lines: [
              {
                speaker: 'Director',
                en: 'Our autumn "Intergenerational Exchange" program pairs retired engineers and teachers with high-school students for Saturday morning robotics and storytelling workshops. Because demand exceeded capacity last term, priority enrollment this week goes to first-time senior mentors before general registration opens on Monday.',
                vi: 'Chương trình "Giao lưu Liên thế hệ" mùa thu ghép cặp các kỹ sư và giáo viên nghỉ hưu với học sinh THPT vào sáng thứ Bảy để thực hành robot và kể chuyện. Do nhu cầu vượt sức chứa kỳ trước, tuần này ưu tiên đăng ký cho các cố vấn cao tuổi tham gia lần đầu trước khi mở cổng chung vào thứ Hai.'
              }
            ],
            questions: [
              {
                qNum: 3,
                stem: 'Who receives registration priority during this week?',
                options: [
                  'Returning retired mentors from last semester',
                  'Senior volunteers joining the mentorship program for the first time',
                  'University engineering professors',
                  'High-school freshmen winning robotics prizes'
                ],
                answer: 1,
                explainVi: '"priority enrollment this week goes to first-time senior mentors before general registration opens on Monday."'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 2 • Hội thoại chuyên môn (Câu 4–7)',
        recordings: [
          {
            id: 'c103-l4',
            title: 'Conversation — Thiết kế Khu căn hộ Liên thế hệ (Intergenerational Housing)',
            lines: [
              {
                speaker: 'Woman',
                en: 'Architect Khoa, we’ve been asked to rethink our standard suburban nursing-home blueprint. The health board noticed that even in spotless, medically well-equipped care facilities on the outskirts, residents frequently experience steep emotional decline within six months of moving in.',
                vi: 'Kiến trúc sư Khoa, chúng ta được đề nghị thiết kế lại mẫu viện dưỡng lão ngoại ô truyền thống. Hội đồng y tế nhận thấy ngay cả ở những cơ sở sạch bong, đủ trang thiết bị y tế ngoài rìa thành phố, cư dân vẫn thường suy sụp tinh thần rõ rệt trong 6 tháng sau khi chuyển vào.'
              },
              {
                speaker: 'Man',
                en: 'That doesn’t surprise me at all. Isolating older adults thirty kilometers from city rhythm signals that society views them purely as fragile patients rather than active neighbors. Look at the Dutch "Humanitas" model—they co-located affordable student apartments right inside senior residences, offering free rent in exchange for thirty hours of neighborly companionship each month.',
                vi: 'Tôi không hề ngạc nhiên. Cách ly người lớn tuổi cách nhịp sống đô thị 30 km gửi đi thông điệp rằng xã hội chỉ xem họ là bệnh nhân yếu ớt chứ không phải hàng xóm năng động. Hãy nhìn mô hình "Humanitas" ở Hà Lan—họ bố trí căn hộ sinh viên ngay trong khu nhà người cao tuổi, miễn tiền thuê đổi lấy 30 giờ bầu bạn sinh hoạt hàng xóm mỗi tháng.'
              },
              {
                speaker: 'Woman',
                en: 'Brilliant concept, though privacy boundaries matter too—older residents don’t want late-night student parties echoing down the corridor!',
                vi: 'Ý tưởng xuất sắc, nhưng ranh giới riêng tư cũng rất quan trọng—các cụ chắc chắn không muốn tiếng tiệc sinh viên đêm khuya vang dọc hành lang đâu!'
              },
              {
                speaker: 'Man',
                en: 'Precisely. That’s an acoustic and zoning puzzle we can solve gracefully: place acoustic-insulated quiet residential wings on upper floors, while designing a sunlit ground-floor courtyard housing a shared community kitchen, botanical terrace, and neighborhood kindergarten. Casual greetings happen naturally every morning without ever intruding on private sleep.',
                vi: 'Chính xác. Đó là bài toán âm học và phân khu mà ta giải quyết êm đẹp được: bố trí các nhánh phòng ở cách âm yên tĩnh ở tầng trên, còn tầng trệt ngập nắng thiết kế sân chung gồm bếp cộng đồng, vườn thực vật và nhà trẻ khu phố. Những lời chào hỏi tự nhiên diễn ra mỗi sáng mà tuyệt đối không xâm phạm giấc ngủ riêng tư.'
              }
            ],
            questions: [
              {
                qNum: 4,
                stem: 'What troubling pattern did the health board observe in conventional suburban nursing homes?',
                options: [
                  'Poor sanitation and shortages of basic medical equipment',
                  'Noticeable emotional deterioration among residents despite high medical standards',
                  'Excessive construction noise from downtown shopping centers',
                  'High turnover among university architects'
                ],
                answer: 1,
                explainVi: 'Dù sạch sẽ và đủ thiết bị y tế, người lớn tuổi bị tách biệt ở ngoại ô vẫn suy giảm cảm xúc nhanh trong 6 tháng đầu.'
              },
              {
                qNum: 5,
                stem: 'How does the Dutch "Humanitas" housing model operate?',
                options: [
                  'University students pay double rent to live near downtown parks',
                  'Students receive free housing in exchange for spending thirty monthly hours socializing with senior neighbors',
                  'Retired doctors provide free medical care to kindergarten pupils',
                  'Older adults relocate to university dormitories during winter'
                ],
                answer: 1,
                explainVi: 'Sinh viên được miễn tiền thuê nhà đổi lấy 30 giờ/tháng giao lưu bầu bạn cùng cư dân cao tuổi.'
              },
              {
                qNum: 6,
                stem: 'What practical concern does the woman raise about mixing students and seniors?',
                options: [
                  'Students might disrupt seniors’ rest with noisy late-night gatherings',
                  'Ground-floor kitchens consume too much electricity',
                  'Kindergarten teachers might complain about parking',
                  'Older residents dislike botanical gardens'
                ],
                answer: 0,
                explainVi: 'Cô lo ngại ranh giới riêng tư và tiếng ồn tiệc sinh viên khuya dọc hành lang.'
              },
              {
                qNum: 7,
                stem: 'How does Architect Khoa balance social connection with personal privacy in his layout?',
                options: [
                  'By banning visitors after 6:00 p.m.',
                  'By separating sound-insulated upper living quarters from vibrant shared ground-floor social spaces',
                  'By building two separate towers three kilometers apart',
                  'By requiring residents to eat every meal silently in their rooms'
                ],
                answer: 1,
                explainVi: 'Phân tầng tinh tế: tầng trên cách âm riêng tư để nghỉ ngơi, tầng trệt là sân chung, bếp cộng đồng và vườn mở tạo giao tiếp tự nhiên.'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 3 • Bài giảng Khoa học Thần kinh C1 (Câu 8–12)',
        recordings: [
          {
            id: 'c103-l5',
            title: 'Lecture — Dự trữ Nhận thức (Cognitive Reserve) & Tính Dẻo của Não bộ Trưởng thành',
            lines: [
              {
                speaker: 'Professor',
                en: 'During the late twentieth century, autopsies conducted in landmark longitudinal studies—most famously the Nun Study—yielded an astonishing neurological puzzle. Several elderly participants whose brain tissue showed extensive physical markers of Alzheimer’s pathology had displayed sharp memory, fluent wit, and independent daily judgment right up until their final weeks.',
                vi: 'Cuối thế kỷ 20, các ca giải phẫu trong những nghiên cứu dọc kinh điển—nổi tiếng nhất là Nghiên cứu các Nữ tu (Nun Study)—đặt ra một câu đố thần kinh học kinh ngạc. Nhiều người cao tuổi có mô não mang dấu hiệu bệnh lý Alzheimer dày đặc nhưng lại vẫn giữ trí nhớ minh mẫn, sự dí dỏm trôi chảy và khả năng tự chủ cho tới tận những tuần cuối đời.'
              },
              {
                speaker: 'Professor',
                en: 'Neuroscientists explain this resilience through "cognitive reserve": the brain’s acquired ability to improvise alternative neural detours when primary circuits sustain wear or disease. Think of a metropolitan road network—if a city relies on one lone highway, a single landslide paralyzes traffic; if it maintains dozens of interconnected avenues and side streets, commuters reroute smoothly around blockages.',
                vi: 'Các nhà khoa học thần kinh giải thích sức chống chịu này qua khái niệm "dự trữ nhận thức" (cognitive reserve): năng lực tự kiến tạo các đường vòng thần kinh thay thế khi mạch chính bị lão hóa hoặc tổn thương. Hãy hình dung mạng lưới đường phố—nếu thành phố chỉ có một quốc lộ độc đạo, một vụ sạt lở làm tê liệt giao thông; còn nếu có hàng chục đại lộ và phố nhánh đan xen, dòng xe dễ dàng chuyển hướng êm ái.'
              },
              {
                speaker: 'Professor',
                en: 'Crucially, building reserve is never sealed off after youth, nor is it achieved merely by repeating familiar crossword puzzles already mastered. Neuroplasticity responds strongest to sustained novelty—acquiring a second language, learning musical phrasing, engaging in unscripted social debate, and maintaining brisk aerobic movement—activities that force disparate brain regions to coordinate simultaneously.',
                vi: 'Điều quan trọng là xây dựng quỹ dự trữ này không hề khép lại sau tuổi trẻ, và cũng không đạt được chỉ bằng cách lặp đi lặp lại trò ô chữ quen thuộc đã thuần thục. Tính dẻo thần kinh phản hồi mạnh nhất với sự mới mẻ bền bỉ—học ngoại ngữ thứ hai, học diễn tấu nhạc cụ, tham gia tranh luận xã hội tự nhiên và vận động nhịp điệu—những hoạt động buộc nhiều vùng não khác nhau phải phối hợp đồng thời.'
              }
            ],
            questions: [
              {
                qNum: 8,
                stem: 'What surprising discovery emerged from the Nun Study autopsies?',
                options: [
                  'Elderly participants showed zero physical brain aging',
                  'Some individuals remained mentally sharp despite severe physical Alzheimer’s markers in their brain tissue',
                  'Crossword puzzles completely prevented physical brain pathology',
                  'Bilingual speakers had physically larger skulls'
                ],
                answer: 1,
                explainVi: 'Nhiều cụ vẫn minh mẫn, sắc bén dù mô não đã xuất hiện dấu hiệu bệnh lý Alzheimer dày đặc.'
              },
              {
                qNum: 9,
                stem: 'Why does the professor compare cognitive reserve to a city with interconnected avenues and side streets?',
                options: [
                  'To show that urban noise accelerates memory decline',
                  'To illustrate how dense neural networks can reroute mental functions around damaged pathways',
                  'To argue that older adults should drive cars daily',
                  'To explain how blood pressure rises during traffic jams'
                ],
                answer: 1,
                explainVi: 'Ẩn dụ mạng lưới giao thông đa nhánh giải thích cách não dùng đường vòng thần kinh thay thế khi đường chính tổn thương.'
              },
              {
                qNum: 10,
                stem: 'Why are familiar crossword puzzles insufficient by themselves to maximize cognitive reserve?',
                options: [
                  'They strain eyesight in dim lighting',
                  'Repeating already-mastered routines lacks the sustained novelty needed to forge fresh neural links',
                  'They exclusively activate motor skills rather than vocabulary',
                  'They raise stress hormones dangerously'
                ],
                answer: 1,
                explainVi: 'Lặp lại thói quen đã thành thạo thiếu tính mới mẻ bền bỉ ("sustained novelty") để kích thích kết nối thần kinh mới.'
              },
              {
                qNum: 11,
                stem: 'Which combination of activities most powerfully stimulates adult neuroplasticity?',
                options: [
                  'Passive television viewing and afternoon napping',
                  'Sustained novel learning (like languages or music), dynamic social dialogue, and aerobic exercise',
                  'Memorizing phone numbers silently for ten minutes once a year',
                  'Avoiding all challenging conversations after age sixty'
                ],
                answer: 1,
                explainVi: 'Học ngoại ngữ, âm nhạc, đối thoại xã hội không kịch bản và vận động aerobic buộc nhiều vùng não phối hợp cùng lúc.'
              },
              {
                qNum: 12,
                stem: 'What encouraging implication can be drawn from paragraph 3 of the lecture?',
                options: [
                  'Adults can continue strengthening cognitive resilience well into midlife and older age',
                  'Cognitive reserve is strictly determined by genetics at birth',
                  'Only formal university degrees contribute to brain health',
                  'Physical exercise has no effect on neurological aging'
                ],
                answer: 0,
                explainVi: '"building reserve is never sealed off after youth" — người trưởng thành hoàn toàn có thể bồi đắp quỹ dự trữ nhận thức suốt đời.'
              }
            ]
          }
        ]
      }
    ],
    reading: {
      title: 'From Lifespan to Healthspan: Reimagining Society for the Hundred-Year Life',
      topicVi: 'Nhân khẩu học, Y tế Dự phòng & Tái cấu trúc Xã hội',
      wordCount: 525,
      passageHtml: `
        <p><span class="para-tag">[1]</span> Public discussion of population aging routinely adopts the vocabulary of crisis—"silver tsunamis," shrinking tax bases, and unsustainable pension bills. <mark class="ev-mark" data-ev="c103r1">Yet demographers point out that rising longevity is not an economic misfortune, but arguably humanity’s grandest public-health triumph: a child born in East Asia or Europe today can reasonably expect three extra decades of life compared with a great-grandparent born in 1920.</mark> The true policy predicament is not that people live longer, but that our institutions remain calibrated to a three-stage industrial life script—education, uninterrupted full-time work, and abrupt retirement at sixty—engineered for a sixty-five-year lifespan.</p>

        <p><span class="para-tag">[2]</span> Equally urgent is closing the widening chasm between "lifespan" (total years lived) and "healthspan" (years lived free from debilitating chronic illness). <mark class="ev-mark" data-ev="c103r2">Over recent decades, modern hospitals have excelled at rescuing patients from acute cardiac crises and extending survival, yet many seniors still spend their final ten to twelve years managing overlapping metabolic, mobility, and depressive conditions.</mark> <mark class="ev-mark" data-ev="c103r3">Reorienting healthcare budgets from late-stage acute repair toward midlife preventive medicine—strength training to preserve muscle mass, early vascular screening, and community nutrition coaching—compresses morbidity into a far shorter window near life’s end.</mark></p>

        <p><span class="para-tag">[3]</span> Extending healthspan inevitably transforms how societies conceptualize work and retirement. <span class="ins-marker">[A]</span> <mark class="ev-mark" data-ev="c103r4">Forcing healthy, experienced professionals out of the workforce overnight on an arbitrary birthday squanders vast institutional memory while frequently triggering a sudden loss of social purpose.</mark> <span class="ins-marker">[B]</span> <mark class="ev-mark" data-ev="c103r5">Progressive employers in Japan and Scandinavia instead pioneer "phased retirement" and encore careers—allowing seasoned specialists over sixty to transition into three-day advisory roles, quality auditing, or apprenticeship mentoring without physically exhausting shifts.</mark> <span class="ins-marker">[C]</span> Crucially, such flexibility requires dismantling ageist hiring assumptions that falsely equate chronological age with technological rigidity. <span class="ins-marker">[D]</span></p>

        <p><span class="para-tag">[4]</span> Yet economic reforms alone cannot succeed if urban architecture sidelines older citizens. <mark class="ev-mark" data-ev="c103r6">Step-free public transit, longer pedestrian crosswalk signals, shaded neighborhood benches spaced every two hundred meters, and accessible lifelong-learning libraries determine whether an eighty-year-old remains an engaged neighbor or becomes housebound.</mark> Epidemiological studies reveal that chronic loneliness among homebound seniors carries a mortality risk comparable to smoking fifteen cigarettes daily—underscoring why <mark class="ev-mark" data-ev="c103r7">civic</mark> design is itself a branch of preventive medicine.</p>

        <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="c103r8">To be sure, blue-collar workers whose bodies have endured decades of heavy manual labor deserve earlier, dignified pension security rather than blanket hikes in retirement age.</mark> <mark class="ev-mark" data-ev="c103r9">Recognizing that diversity—pairing humane social protection for strenuous trades with flexible late-career pathways and lifelong preventive care—turns demographic aging from a fiscal liability into a multigenerational dividend.</mark> <mark class="ev-mark" data-ev="c103r10">Ultimately, the measure of a civilized society is not merely how many years it adds to human life, but how much vitality, dignity, and belonging it adds to those years.</mark></p>
      `,
      questions: [
        {
          id: 'c103r1', qNum: 1, type: 'Attitude',
          stem: 'How does paragraph 1 reframe the common media narrative of a "silver tsunami"?',
          options: [
            'By denying that pension budgets face demographic adjustments',
            'By portraying increased longevity as a major triumph undermined only by outdated twentieth-century social scripts',
            'By arguing that life expectancy has stopped growing in East Asia',
            'By claiming that retirement should be abolished completely at age eighty'
          ],
          answer: 1, evidenceId: 'c103r1',
          explainVi: 'Tuổi thọ tăng là thành tựu y tế công cộng vĩ đại; nút thắt nằm ở việc thể chế giáo dục – lao động – nghỉ hưu vẫn mắc kẹt ở kịch bản 3 chặng cũ.'
        },
        {
          id: 'c103r2', qNum: 2, type: 'Detail',
          stem: 'What gap between "lifespan" and "healthspan" is highlighted in paragraph 2?',
          options: [
            'Hospitals extend total years of survival, yet many seniors endure over a decade of overlapping chronic illnesses',
            'Healthspan has grown faster than lifespan in industrial countries',
            'Modern hospitals refuse to treat acute cardiac emergencies',
            'Midlife strength training shortens overall longevity'
          ],
          answer: 0, evidenceId: 'c103r2',
          explainVi: 'Y học kéo dài tổng số năm sống (lifespan), nhưng nhiều người cao tuổi vẫn phải chịu 10–12 năm cuối đời sống chung với đa bệnh lý mạn tính.'
        },
        {
          id: 'c103r3', qNum: 3, type: 'Detail',
          stem: 'What does "compressing morbidity" in paragraph 2 achieve?',
          options: [
            'Eliminating all hospital emergency rooms nationwide',
            'Shortening the period of chronic illness near the end of life through earlier preventive care',
            'Encouraging patients to ignore metabolic screenings until age seventy',
            'Replacing nutrition coaching with surgical interventions'
          ],
          answer: 1, evidenceId: 'c103r3',
          explainVi: 'Nén giai đoạn bệnh tật ("compresses morbidity into a far shorter window near life’s end") bằng y tế dự phòng từ tuổi trung niên.'
        },
        {
          id: 'c103r4', qNum: 4, type: 'Detail',
          stem: 'What twin harms result from abrupt mandatory retirement at an arbitrary age (paragraph 3)?',
          options: [
            'Higher factory accidents and lower student test scores',
            'Loss of valuable institutional expertise alongside a sudden drop in retirees’ sense of purpose',
            'Immediate bankruptcy of Japanese pension funds',
            'Shortages of office space for younger graduates'
          ],
          answer: 1, evidenceId: 'c103r4',
          explainVi: 'Lãng phí kho kinh nghiệm tổ chức quý giá đồng thời gây hụt hẫng mục đích sống đột ngột cho người nghỉ hưu.'
        },
        {
          id: 'c103r5', qNum: 5, type: 'Insertion',
          stem: 'In which position — [A], [B], [C], or [D] — in paragraph 3 would the following sentence best fit?\n"Yet keeping older staff in rigid, sixty-hour schedules is neither realistic nor desirable."',
          options: ['[A]', '[B]', '[C]', '[D]'],
          answer: 1, evidenceId: 'c103r5',
          explainVi: 'Trước [B] phê phán việc ép nghỉ đột ngột; câu chèn cân bằng lại rằng ép làm tiếp 60 giờ/tuần cũng phi thực tế, mở đường hoàn hảo cho mô hình "phased retirement" (nghỉ hưu từng bước 3 ngày/tuần) ngay sau [B].'
        },
        {
          id: 'c103r6', qNum: 6, type: 'Detail',
          stem: 'Why does the author compare severe loneliness to smoking fifteen cigarettes daily in paragraph 4?',
          options: [
            'To prove that tobacco taxes should fund public benches',
            'To emphasize that accessible urban design preventing social isolation directly saves lives',
            'To argue that eighty-year-olds should move into isolated rural farms',
            'To suggest that libraries are more harmful than crowded buses'
          ],
          answer: 1, evidenceId: 'c103r6',
          explainVi: 'So sánh số liệu dịch tễ nhấn mạnh thiết kế đô thị không rào cản giúp tránh cô lập xã hội chính là một nhánh của y tế dự phòng.'
        },
        {
          id: 'c103r7', qNum: 7, type: 'Vocab',
          stem: 'The word "civic" in paragraph 4 is closest in meaning to ______.',
          options: ['public and municipal', 'private and corporate', 'ancient and religious', 'surgical and clinical'],
          answer: 0, evidenceId: 'c103r7',
          explainVi: '"Civic design" = thiết kế không gian công cộng đô thị ("public and municipal").'
        },
        {
          id: 'c103r8', qNum: 8, type: 'Purpose',
          stem: 'Why does the author mention "blue-collar workers" in paragraph 5?',
          options: [
            'To argue that retirement ages should be raised identically for every occupation',
            'To introduce an ethical nuance showing that manual laborers need earlier pension protection rather than uniform retirement hikes',
            'To prove that manual trades suffer less physical wear than office jobs',
            'To criticize Scandinavian factories for hiring older advisors'
          ],
          answer: 1, evidenceId: 'c103r8',
          explainVi: 'Lập luận nhân văn, tinh tế chuẩn C1: không cào bằng tăng tuổi nghỉ hưu vì lao động chân tay nặng nhọc xứng đáng được nghỉ sớm an toàn.'
        },
        {
          id: 'c103r9', qNum: 9, type: 'Inference',
          stem: 'What can be inferred about the author’s policy approach to aging societies?',
          options: [
            'Effective adaptation requires tailored, multi-sector reforms spanning healthcare, labor flexibility, and city design',
            'Raising pension taxes alone resolves every challenge of population aging',
            'Preventive medicine works only for wealthy corporate executives',
            'Younger workers lose jobs whenever seniors work part-time as mentors'
          ],
          answer: 0, evidenceId: 'c103r9',
          explainVi: 'Cần phối hợp đa ngành (y tế dự phòng + lao động linh hoạt có phân hóa ngành nghề + thiết kế đô thị thân thiện).'
        },
        {
          id: 'c103r10', qNum: 10, type: 'Main Idea',
          stem: 'Which sentence best captures the concluding philosophical statement in paragraph 5?',
          options: [
            'Quality of health, dignity, and social inclusion matter as deeply as sheer longevity',
            'Extending maximum human lifespan to 120 years is medicine’s sole priority',
            'Pension budgets should focus solely on emergency hospital care',
            'Traditional three-stage careers remain optimal for modern cities'
          ],
          answer: 0, evidenceId: 'c103r10',
          explainVi: 'Thước đo xã hội văn minh không chỉ là cộng thêm bao nhiêu năm vào cuộc đời, mà là cộng thêm bao nhiêu sức sống, phẩm giá và sự gắn kết vào những năm tháng đó.'
        }
      ]
    },
    writing: {
      task1: {
        register: 'Thư mời Diễn giả Học thuật C1 (Formal Keynote Invitation • ≥150 từ • 1/3 điểm)',
        title: 'Thư mời Giáo sư Y tế Công cộng Quốc tế làm Diễn giả Chính Hội nghị Lão hóa Khỏe mạnh',
        promptEn: `You are the Organizing Chair of the Southeast Asian Forum on Healthy Aging and Preventive Medicine, hosted in Hanoi this November. You wish to invite Professor Kenji Takahashi from the University of Tokyo—a leading expert on age-friendly urban design—to deliver the opening keynote address.

Write a formal invitation letter to Professor Takahashi. In your letter, you should:
• explain the forum’s theme and why his specific research aligns closely with regional needs;
• outline the expected audience, keynote format (35-minute lecture + 15-minute Q&A), and covered hospitality (business-class airfare and accommodation);
• invite him to confirm availability by July 15 and offer to arrange an optional visit to a local community health clinic.`,
        outlineVi: [
          'Mở thư: Trân trọng gửi lời mời chính thức Giáo sư Takahashi làm Diễn giả Chính phiên khai mạc Diễn đàn tại Hà Nội tháng 11.',
          'Thân thư 1: Nêu lý do đặc biệt trân trọng công trình của ông về thiết kế đô thị thân thiện người cao tuổi và ý nghĩa cấp thiết với tốc độ già hóa tại Việt Nam & ASEAN.',
          'Thân thư 2: Nêu chi tiết chuyên nghiệp: đối tượng 400 bác sĩ, nhà quy hoạch & hoạch định chính sách; định dạng 35 phút diễn thuyết + 15 phút hỏi đáp; toàn bộ vé máy bay hạng thương gia & khách sạn 5 sao do Ban tổ chức đài thọ; gợi ý chuyến thăm thực địa mô hình chăm sóc sức khỏe cộng đồng.',
          'Kết thư: Mong nhận phản hồi trước 15/07 + Yours sincerely.'
        ],
        phrases: [
          'On behalf of the Organizing Committee, it is my distinct privilege to invite you to deliver...',
          'Your seminal fieldwork on age-friendly urban neighborhoods resonates deeply with...',
          'The plenary session will bring together roughly four hundred clinicians, planners, and policymakers...',
          'Naturally, the Forum will cover round-trip business-class airfare, accommodation, and local hospitality.',
          'Should your schedule permit, we would also be delighted to arrange a brief visit to...'
        ],
        modelEn: `Dear Professor Takahashi,

On behalf of the Organizing Committee, it is my distinct privilege to invite you to deliver the opening keynote address at the Southeast Asian Forum on Healthy Aging and Preventive Medicine, convening in Hanoi on November 12–13.

As Vietnam and neighboring economies navigate among the fastest demographic transitions in Asia, your seminal scholarship on age-friendly streetscapes and community-based preventive care resonates deeply with our central theme: "Extending Healthspan Through Civic and Clinical Innovation." Your insights into translating urban architecture into measurable geriatric well-being would illuminate vital pathways for regional leaders.

The opening plenary will gather approximately four hundred clinicians, municipal planners, and public-health policymakers. We envision a thirty-five-minute keynote lecture followed by a fifteen-minute moderated dialogue. Naturally, our committee will cover round-trip business-class airfare, four nights’ hotel accommodation, and full local hospitality. Should your schedule permit an additional half-day, we would also be delighted to host a private visit to our pilot intergenerational community health clinic.

We would be most grateful for confirmation of your availability by July 15, and I remain entirely at your disposal for any preliminary inquiries.

Yours sincerely,
Dr. Hoang Minh Tuan
Organizing Chair, Southeast Asian Forum on Healthy Aging`,
        rubricVi: 'Đạt chuẩn C1 xuất sắc (9.5): Văn phong ngoại giao học thuật mẫu mực ("it is my distinct privilege", "seminal scholarship", "convening in Hanoi"), đầy đủ chi tiết hậu cần tinh tế, ~205 từ.'
      },
      task2: {
        essayType: 'Nguyên nhân & Giải pháp C1 (Causes & Solutions • ≥280 từ • 2/3 điểm)',
        title: 'Hội chứng Cô đơn Đô thị ở Người cao tuổi và Người trẻ: Nguyên nhân Cấu trúc & Giải pháp',
        promptEn: `Despite living in densely populated modern cities connected by instant digital communication, growing numbers of both young adults and elderly residents report experiencing chronic loneliness and social isolation.

Examine the underlying causes of this urban paradox and propose effective institutional and community solutions. Write at least 250 words.`,
        outlineVi: [
          'Mở bài: Nêu nghịch lý đô thị hiện đại (sống chen chúc cạnh hàng triệu người và kết nối mạng 24/7 nhưng cảm giác cô đơn mạn tính lại gia tăng ở cả người trẻ lẫn người cao tuổi) + Định hướng phân tích 2 nguyên nhân cấu trúc và giải pháp đồng bộ.',
          'Thân bài 1 — Nguyên nhân cấu trúc (2 Causes): (1) Biến đổi cấu trúc gia đình và không gian đô thị thương mại hóa (chung cư khép kín thay xóm ngõ mở; các "không gian thứ ba" miễn phí như sân chơi, thư viện, quán trà cộng đồng bị thu hẹp); (2) Ảo giác kết nối số thụ động thay thế cho tương tác trực tiếp có chiều sâu, cộng với áp lực giờ làm dài khiến việc hẹn gặp đời thực trở nên xa xỉ.',
          'Thân bài 2 — Giải pháp cấp thể chế và cộng đồng (2 Matched Solutions): (1) Quy hoạch đô thị coi "hạ tầng xã hội" (công viên có ghế ngồi, thư viện mở, nhà ở liên thế hệ) ngang hàng với đường sá; (2) Nhân rộng mô hình "kê đơn xã hội" (social prescribing) tại trạm y tế phường — kết nối người cô đơn với câu lạc bộ đi bộ, làm vườn, cố vấn cộng đồng — đi kèm quy chế tôn trọng giờ nghỉ tại doanh nghiệp.',
          'Kết bài: Khẳng định cô đơn đô thị không phải lỗi yếu đuối cá nhân mà là bài toán thiết kế cộng đồng có thể chữa lành bằng không gian sống nhân văn.'
        ],
        phrases: [
          'One of the starkest ironies of contemporary metropolitan life is the epidemic of solitude amid physical crowding.',
          'Rather than stemming merely from individual shyness, this paradox reflects deeper structural shifts.',
          'Foremost is the erosion of accessible "third places" alongside nuclearized high-rise living.',
          'Addressing a systemic civic deficit demands intentional interventions across urban planning and community health.',
          'Ultimately, loneliness is not an inevitable price of modernization, but a design challenge societies can consciously remedy.'
        ],
        modelEn: `One of the starkest ironies of contemporary metropolitan life is the quiet spread of chronic loneliness amid unprecedented physical density and round-the-clock digital connectivity. Affecting both relocated young professionals and aging retirees, this epidemic stems less from personal frailty than from structural shifts in urban design and social rhythms—shifts that demand deliberate institutional remedies.

Two interlocking forces drive modern urban isolation. Foremost is the disappearance of accessible "third places"—informal, non-commercial arenas outside home and work where neighbors cross paths effortlessly. High-rise apartment towers with private elevators, long suburban commutes, and commercialized boulevards leave scant room for casual porch conversations, particularly stranding retirees whose adult children work demanding hours across town. Compounding this spatial fragmentation is the substitution of curated digital scrolling for reciprocal presence. While messaging apps sustain superficial updates, algorithmic feeds absorb scarce evening hours that once nurtured neighborhood clubs, volunteer associations, or unhurried dinners—leaving young adults hyper-connected online yet emotionally unseen offline.

Rebuilding urban belonging requires treating social infrastructure as a core public-health investment. At the municipal level, urban planners should mandate barrier-free pocket parks, sunlit community libraries, and mixed-generation housing developments where students and seniors share ground-floor gardens and kitchens. Simultaneously, primary healthcare clinics can adopt "social prescribing"—a proven practice in Britain and Japan whereby doctors connect isolated patients not solely to medication, but to funded walking circles, choir groups, and neighborhood mentoring networks. Employers, too, play a vital role by curbing chronic after-hours overtime so working adults retain the time and emotional bandwidth to invest in friendships and civic life.

Ultimately, urban loneliness is neither a private character flaw nor an unavoidable byproduct of economic progress. By designing humane, walkable neighborhoods and nurturing real-world civic rituals, modern cities can transform physical proximity back into genuine human community.`,
        rubricVi: 'Đạt chuẩn C1 xuất sắc (9.5): Khái niệm xã hội học đắt giá ("third places", "spatial fragmentation", "social prescribing"), phân tích chạm sâu cả hai đối tượng người trẻ & người cao tuổi, ~320 từ.'
      }
    },
    speaking: {
      part1: [
        {
          topicEn: 'Let’s talk about healthy aging and longevity.',
          questions: [
            { q: 'What habits do the healthiest older people you know share in common?', sample: 'Every vibrant octogenarian I admire shares three traits: waking early for gentle outdoor exercise, staying genuinely curious about current events, and maintaining a warm circle of neighbors or grandchildren.' },
            { q: 'Should retired professionals remain active in part-time mentoring or volunteering?', sample: 'Yes, if they wish to. Sharing hard-earned craft or leadership wisdom benefits younger generations immensely while giving retirees a deeply fulfilling daily rhythm.' },
            { q: 'Do people in your country talk openly enough about mental health?', sample: 'Younger urban generations have grown far more open and empathetic toward burnout and anxiety, though stigma still lingers among older adults who were taught to endure stress silently.' }
          ]
        },
        {
          topicEn: 'Now, let’s talk about neighborhoods and community.',
          questions: [
            { q: 'Do you know your immediate neighbors well?', sample: 'Fairly well—we share a building chat group for package alerts and greet each other warmly in the elevator, though daily chats are definitely briefer than in my parents’ old street neighborhood.' },
            { q: 'What facility makes a residential neighborhood feel truly welcoming?', sample: 'A shaded, car-free community courtyard with benches where toddlers learn to cycle while seniors practice tai chi brings instant warmth to any block.' },
            { q: 'How can busy young residents stay connected with elderly relatives living far away?', sample: 'Short, predictable weekly video routines—like a ten-minute Sunday morning coffee call—keep bonds far warmer than rare, overly formal holiday phone calls.' }
          ]
        }
      ],
      part2: {
        situationEn: 'A municipal Health Department has funding to launch one new city-wide preventive health initiative aimed at adults aged fifty and over. Three options are under review:',
        options: [
          { label: 'Option A', text: 'Establishing free neighborhood "Active Aging Hubs" offering morning strength classes, blood-pressure checks, and social tea clubs' },
          { label: 'Option B', text: 'Distributing expensive fitness-tracking smartwatches to 10,000 seniors without follow-up coaching' },
          { label: 'Option C', text: 'Building a single luxury private geriatric hospital on the far outskirts of the city' }
        ],
        frameworkVi: [
          'Chọn Option A (Mở các Điểm "Lão hóa Chủ động" ngay tại khu phố kết hợp tập sức mạnh buổi sáng, đo huyết áp và câu lạc bộ trà giao lưu).',
          '2 lợi ích C1: (1) Đánh trúng đồng thời cả 3 trụ cột sức khỏe tuổi già: thể chất (duy trì khối cơ), sàng lọc tim mạch sớm và kết nối xã hội chống cô đơn; (2) Nằm ngay gần nhà nên người lớn tuổi dễ đi bộ tới đều đặn mỗi ngày.',
          'Phản biện B & C: Phát đồng hồ thông minh không có người hướng dẫn dễ bị bỏ xó trong ngăn kéo vì rào cản công nghệ; xây 1 bệnh viện tư xa hoa ở ngoại ô chỉ phục vụ nhóm nhỏ có tiền ở giai đoạn bệnh đã nặng, đi ngược mục tiêu y tế dự phòng toàn dân.'
        ],
        modelSpeech: `When allocating public-health funds to expand healthy longevity for residents aged fifty and above, Option A—establishing accessible neighborhood Active Aging Hubs—is unmistakably the highest-impact choice.

Its power lies in tackling physical and emotional health simultaneously at the doorstep. Placing free strength-and-balance classes, routine blood-pressure monitoring, and warm social tea circles right inside local wards removes transportation barriers and builds lasting peer accountability—preventing falls, cardiovascular crises, and silent loneliness all at once.

Neither alternative matches this preventive reach. Handing out expensive smartwatches without human coaching ignores how frequently unfamiliar gadgets end up abandoned in drawers; passive step counters cannot replace real community encouragement. Meanwhile, constructing a single luxury geriatric hospital on the distant outskirts treats illness only after health has deteriorated and prices out ordinary retirees—undermining the core mission of equitable preventive care.

Therefore, neighborhood Active Aging Hubs offer the most inclusive, humane, and cost-effective path to vibrant longevity.`
      },
      part3: {
        centralTopic: 'Societies can adapt positively to rapid population aging',
        nodes: {
          top: 'Invest in midlife preventive care',
          left: 'Offer flexible phased retirement',
          right: 'Design age-friendly public spaces',
          ownIdea: '[Your own idea] → Foster intergenerational housing & lifelong learning'
        },
        modelSpeech: `Rather than treating population aging as an inevitable demographic decline, forward-looking nations can harness longer lives as a profound social dividend through coordinated structural reform.

First, pivoting healthcare investment toward midlife preventive medicine—prioritizing muscular strength, early vascular screening, and healthy nutrition—compresses chronic illness and extends vigorous healthspan well into residents’ seventies and eighties. Second, replacing abrupt mandatory retirement with flexible, phased advisory roles allows seasoned professionals to contribute institutional wisdom without physical burnout while stabilizing pension finances. Third, universal urban design—step-free transit, ample benches, and well-lit crossings—enables older adults to remain independent consumers and active citizens rather than isolated dependents.

Adding an idea of my own, fostering intergenerational housing and open senior university courses bridges generational empathy while continually stimulating adult cognitive reserve.

Ultimately, when healthcare, workplaces, and urban spaces evolve in tandem with human longevity, an aging society becomes wiser, kinder, and remarkably resilient.`,
        followUps: [
          { q: 'Will keeping older employees working longer reduce job opportunities for young graduates?', sample: 'Economic evidence largely refutes that "lump-of-labor fallacy." Senior advisors and digital-native juniors hold complementary skills; keeping experienced workers earning and spending actually expands overall economic demand.' },
          { q: 'How can traditional Asian expectations of family eldercare adapt when adult children work full-time in nuclear families?', sample: 'By combining deep filial devotion with professional daytime community care centers and home-visit nurses—relieving family caregivers from burnout while preserving warm daily family presence.' },
          { q: 'What single change would make your own city immediately friendlier for an eighty-year-old pedestrian?', sample: 'Clearing parked motorbikes off sidewalks, smoothing uneven curbs into gentle ramps, and extending green pedestrian crossing timers by five extra seconds.' }
        ]
      }
    }
  }
];

{
  const exam = window.VSTEP_EXAMS_C1.find(e => e.id === "c1-01");
  exam.reading = [exam.reading,
  {
    "title": "The answers nobody marked",
    "topicVi": "Sai lệch do cách chọn mẫu đánh giá",
    "wordCount": 537,
    "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"c1-01-r0p1\">When the admissions office at the fictional North Quay Institute introduced a program to flag applications for closer reading, it was careful about the language of its announcement. The program would advise, the announcement said, while people would continue to decide. On paper this distinction was clear. In practice an adviser can exercise considerable influence without making a single final decision. An application marked for discussion would occupy several minutes of a meeting. An unmarked one might pass across a reader's desk in the time it took to reach for the next folder. The question was therefore less who signed the decision than what the signatory had been invited to notice.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"c1-01-r0p2\">To check the system, the institute asked two experienced tutors to examine a hundred flagged applications independently. They agreed that most deserved the extra attention. A report described this agreement as evidence that the system was finding the right cases. That statement was defensible within limits. It told the reader something about the files the program selected. It said nothing directly about files it had left alone. Imagine judging the accuracy of a lost-property office solely by inspecting the umbrellas on its shelves. Even if every umbrella there belonged to someone who had reported a loss, there might still be dozens waiting in railway carriages.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"c1-01-r0p3\">A tutor called Malik proposed reading a random sample from the unmarked pile. His suggestion met a practical objection. There were so many more unmarked files that a sample small enough for staff to read might contain very few interesting cases. Increasing the sample would take time away from current applicants. Malik accepted this difficulty, but objected to treating it as evidence that no problem existed. He suggested a modest initial sample and a clear statement about how much uncertainty would remain. A result that was too uncertain to support a confident conclusion could still guide the design of the next check.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"c1-01-r0p4\">Something unexpected happened during that first check. The tutors disagreed about a group of applications from people returning to education after work. One tutor regarded a long break in formal study as a reason to look more closely. The other looked for evidence of recent independent learning and found it in descriptions of work. Neither was accusing the other of careless reading. They were applying different interpretations of what counted as preparation. Calling one tutor's judgement the correct answer would make the figures tidier, but it would also quietly settle a question that the admissions committee had never discussed.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"c1-01-r0p5\">The committee consequently separated two tasks that had previously appeared under the single heading of accuracy. It would ask whether the program consistently followed the agreed reading policy and, separately, whether that policy directed attention to the evidence the institute valued. Adjusting the program might improve the first without resolving the second. A committee member who had hoped for a straightforward comparison of machine and human performance found the outcome disappointing. Malik saw a different benefit. A device introduced to spare readers from reconsidering familiar decisions had forced them to explain those decisions more precisely. Whether this amounted to progress would depend, he added, on what happened to the applicants whose files were now being read in a different light.</mark></p>",
    "questions": [
      {
        "stem": "How could the program influence decisions without formally making them?",
        "options": [
          "It could sign files after meetings.",
          "It could remove tutors from the committee.",
          "It could redistribute readers' attention.",
          "It could rewrite an applicant's statement."
        ],
        "answer": 2,
        "explainVi": "Gắn cờ quyết định hồ sơ nào được thảo luận lâu, qua đó định hướng điều người ký chú ý.",
        "id": "c1-01-q11",
        "qNum": 11,
        "type": "Inference",
        "evidenceId": "c1-01-r0p1"
      },
      {
        "stem": "Who is “the signatory” in the final sentence?",
        "options": [
          "The software supplier",
          "The person formally approving the decision",
          "The applicant who wrote the file",
          "The officer writing the announcement"
        ],
        "answer": 1,
        "explainVi": "Đoạn văn đối chiếu người ký quyết định với hệ thống định hướng sự chú ý của họ.",
        "id": "c1-01-q12",
        "qNum": 12,
        "type": "Reference",
        "evidenceId": "c1-01-r0p1"
      },
      {
        "stem": "Which claim did the tutors' first check directly support?",
        "options": [
          "All deserving cases had been flagged.",
          "Unmarked cases required no reading.",
          "Human decisions were equally accurate.",
          "Many selected files merited attention."
        ],
        "answer": 3,
        "explainVi": "Họ chỉ đọc hồ sơ đã gắn cờ nên chỉ kết luận được về nhóm đó.",
        "id": "c1-01-q13",
        "qNum": 13,
        "type": "Scope",
        "evidenceId": "c1-01-r0p2"
      },
      {
        "stem": "What do umbrellas left in railway carriages represent?",
        "options": [
          "Cases warranting attention that were never selected",
          "Applications already judged correctly",
          "Flagged files that need no further review",
          "Tutors whose judgements conflict"
        ],
        "answer": 0,
        "explainVi": "Ô còn trên tàu tương ứng trường hợp cần xét nhưng chưa lọt vào nhóm được kiểm.",
        "id": "c1-01-q14",
        "qNum": 14,
        "type": "Analogy",
        "evidenceId": "c1-01-r0p2"
      },
      {
        "stem": "Why might a feasible random sample prove inconclusive?",
        "options": [
          "Tutors could identify every applicant.",
          "Relevant exceptions might be too rare in it.",
          "The program selected files at random.",
          "All unmarked applications had been destroyed."
        ],
        "answer": 1,
        "explainVi": "Mẫu nhỏ từ nhóm lớn có thể chứa rất ít trường hợp đáng chú ý.",
        "id": "c1-01-q15",
        "qNum": 15,
        "type": "Reasoning",
        "evidenceId": "c1-01-r0p3"
      },
      {
        "stem": "How does Malik respond to the cost objection?",
        "options": [
          "By demanding an immediate census",
          "By treating uncertainty as proof of failure",
          "By proposing a limited check with explicit uncertainty",
          "By transferring every decision to the program"
        ],
        "answer": 2,
        "explainVi": "Ông chấp nhận khó khăn và đề nghị mẫu bước đầu kèm nêu rõ bất định.",
        "id": "c1-01-q16",
        "qNum": 16,
        "type": "Attitude",
        "evidenceId": "c1-01-r0p3"
      },
      {
        "stem": "What did the disagreement over returning learners expose?",
        "options": [
          "A data-entry error",
          "An attempt to mislead the tutors",
          "A conflict over who signed the report",
          "An unsettled meaning of academic preparation"
        ],
        "answer": 3,
        "explainVi": "Hai người coi trọng khoảng nghỉ học và bằng chứng tự học khác nhau.",
        "id": "c1-01-q17",
        "qNum": 17,
        "type": "Inference",
        "evidenceId": "c1-01-r0p4"
      },
      {
        "stem": "Why would naming one tutor's judgement correct be consequential?",
        "options": [
          "It would implicitly set a policy standard.",
          "It would require every applicant to reapply.",
          "It would make random sampling impossible.",
          "It would show both tutors read carelessly."
        ],
        "answer": 0,
        "explainVi": "Chọn đáp án chuẩn sẽ ngầm giải quyết câu hỏi chính sách mà hội đồng chưa bàn.",
        "id": "c1-01-q18",
        "qNum": 18,
        "type": "Implication",
        "evidenceId": "c1-01-r0p4"
      },
      {
        "stem": "Which change could improve consistency while leaving the policy question open?",
        "options": [
          "Inviting applicants to chair meetings",
          "Making the program follow existing guidance more faithfully",
          "Removing reading criteria entirely",
          "Asking tutors to ignore all flags"
        ],
        "answer": 1,
        "explainVi": "Tuân thủ quy tắc tốt hơn không xác nhận quy tắc coi trọng đúng bằng chứng.",
        "id": "c1-01-q19",
        "qNum": 19,
        "type": "Distinction",
        "evidenceId": "c1-01-r0p5"
      },
      {
        "stem": "What qualification does Malik attach to his positive interpretation?",
        "options": [
          "A smaller sample would always be better.",
          "Tutors must agree before assessing any file.",
          "Clearer reasoning matters insofar as it affects applicants in practice.",
          "The software must ultimately replace human review."
        ],
        "answer": 2,
        "explainVi": "Malik nói tiến bộ còn tùy điều thực sự xảy ra với ứng viên được đọc theo cách mới.",
        "id": "c1-01-q20",
        "qNum": 20,
        "type": "Attitude",
        "evidenceId": "c1-01-r0p5"
      }
    ]
  }
];
}

{
  const exam = window.VSTEP_EXAMS_C1.find(e => e.id === "c1-01");
  exam.reading = [exam.reading].flat().concat({
  "title": "A caption with two authors",
  "topicVi": "Quyết định biên tập trong phụ đề tự động",
  "wordCount": 522,
  "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"c1-01-q21p1\">Before the Marlow Archive began putting its interviews online, its catalogue identified recordings by speaker, date and subject. A visitor who wanted to find an account of the old fish market might spend an afternoon listening. Automatic captions promised to turn that afternoon into a search lasting seconds. The first demonstration was impressive: a researcher entered the name of a street and heard a shopkeeper describing it in her own voice. What the demonstration did not reveal was how the researcher would discover a street whose name the system had failed to recognise. A successful search announced itself; an unsuccessful one might leave no trace of the question that had been asked.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"c1-01-q21p2\">Volunteers were invited to correct the captions. One changed a sentence from “we used to wait for the bell” to “we used to wait for Belle”. She knew that Belle had driven the market bus. The correction transformed a vague reference to a sound into a precise reference to a person. Another volunteer, hearing the same passage, thought there really had been a bell at the depot. Neither interpretation was absurd. The recording included a laugh immediately after the disputed word, and the interviewer had moved on without asking what the speaker meant. Turning the preferred reading into ordinary printed text would remove any sign that a choice had been made.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"c1-01-q21p3\">The archive considered displaying a confidence percentage beside each word. This appealed to the engineer, whose software already produced such figures, but it did not answer the volunteers' disagreement. A percentage described how readily the system had selected one string of sounds over another. It could not say whether a local historian possessed relevant knowledge about a bus driver or whether a visitor might read a capital letter as proof of identity. Indeed, a confident mistake was precisely the kind that an editor rushing through a long transcript might be least inclined to inspect.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"c1-01-q21p4\">A different arrangement emerged from a test with readers. The main caption kept the volunteers' preferred interpretation, while a small note at the disputed point gave the alternative and linked to the original sound. The archive indexed both forms. Someone searching for a depot bell might now find an account of a bus driver, which was an inconvenience, but they could listen and decide whether it belonged in their research. The staff chose to accept a few irrelevant results in order to reduce the risk that relevant ones disappeared without anyone knowing. They did not apply this treatment to every word, reserving it for alternatives that changed an identifiable person, place or event.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"c1-01-q21p5\">The greatest surprise came after the new catalogue opened. A relative of the driver supplied a dated photograph with the bus registration visible. It supported Belle's connection to the market without establishing what the interviewee had intended on that particular occasion. The archive added the photograph to the note and kept both readings. Some visitors found this indecisive. For the archivist, however, preserving the difference between evidence about the world and evidence about a particular utterance was part of making the past searchable without pretending that it had suddenly become perfectly legible.</mark></p>",
  "questions": [
    {
      "qNum": 21,
      "id": "c1-01-q21i0",
      "evidenceId": "c1-01-q21p1",
      "type": "Inference",
      "stem": "Which limitation was least visible in the demonstration?",
      "options": [
        "The delay before audio began playing",
        "The number of interviews indexed",
        "Relevant recordings omitted by a search",
        "The absence of speakers' voices"
      ],
      "answer": 2,
      "explainVi": "Tìm thành công thì thấy ngay; tên bị nhận sai có thể làm mất kết quả mà không ai biết."
    },
    {
      "qNum": 22,
      "id": "c1-01-q21i1",
      "evidenceId": "c1-01-q21p1",
      "type": "Purpose",
      "stem": "Why contrast an afternoon with seconds?",
      "options": [
        "To show what made automated indexing attractive",
        "To establish the ideal interview length",
        "To measure how often searches failed",
        "To show that the catalogue already indexed every word"
      ],
      "answer": 0,
      "explainVi": "So sánh làm rõ lợi ích thời gian mà phụ đề hứa hẹn."
    },
    {
      "qNum": 23,
      "id": "c1-01-q21i2",
      "evidenceId": "c1-01-q21p2",
      "type": "Implication",
      "stem": "What would an unqualified printed correction conceal?",
      "options": [
        "The identity of the interviewer",
        "The fact that a bus existed",
        "The time of the recording",
        "The interpretive decision behind the capital letter"
      ],
      "answer": 3,
      "explainVi": "Viết Belle như chữ thông thường che việc người sửa đã chọn một cách hiểu."
    },
    {
      "qNum": 24,
      "id": "c1-01-q21i3",
      "evidenceId": "c1-01-q21p2",
      "type": "Evidence",
      "stem": "Why did the recording itself fail to settle the dispute?",
      "options": [
        "The original tape had been erased",
        "The speaker's reference was never clarified",
        "Both volunteers had missed the laugh",
        "The interview explicitly named two drivers"
      ],
      "answer": 1,
      "explainVi": "Sau tiếng cười, người phỏng vấn chuyển chủ đề mà không làm rõ."
    },
    {
      "qNum": 25,
      "id": "c1-01-q21i4",
      "evidenceId": "c1-01-q21p3",
      "type": "Distinction",
      "stem": "What did the proposed percentage primarily reflect?",
      "options": [
        "The system's preference among candidate forms",
        "An expert's knowledge of local history",
        "The probability that Belle owned a bus",
        "The editorial importance of a word"
      ],
      "answer": 0,
      "explainVi": "Điểm số mô tả quá trình chọn dạng âm của máy chứ không đánh giá tư liệu địa phương."
    },
    {
      "qNum": 26,
      "id": "c1-01-q21i5",
      "evidenceId": "c1-01-q21p3",
      "type": "Inference",
      "stem": "How might confidence figures inadvertently preserve errors?",
      "options": [
        "Readers may refuse to hear uncertain audio",
        "Volunteers may correct only street names",
        "Editors may overlook confidently rendered words",
        "Low scores necessarily indicate wrong words"
      ],
      "answer": 2,
      "explainVi": "Biên tập viên vội dễ bỏ qua chỗ máy tỏ ra chắc chắn dù sai."
    },
    {
      "qNum": 27,
      "id": "c1-01-q21i6",
      "evidenceId": "c1-01-q21p4",
      "type": "Trade-off",
      "stem": "What price did the archive accept for broader retrieval?",
      "options": [
        "Every word would need two captions",
        "Original recordings would load more slowly",
        "Researchers would lose access to the preferred reading",
        "Some searches would retrieve irrelevant material"
      ],
      "answer": 3,
      "explainVi": "Lập chỉ mục cả hai dạng có thể trả kết quả thừa nhưng giảm bỏ sót."
    },
    {
      "qNum": 28,
      "id": "c1-01-q21i7",
      "evidenceId": "c1-01-q21p4",
      "type": "Scope",
      "stem": "Which dispute would most clearly qualify for a note?",
      "options": [
        "A different reading that identifies another person",
        "A minor pause with no effect on meaning",
        "A change of font size",
        "A volunteer's preference for shorter sentences"
      ],
      "answer": 0,
      "explainVi": "Ghi chú dành cho cách hiểu làm đổi người, địa điểm hay sự kiện có thể xác định."
    },
    {
      "qNum": 29,
      "id": "c1-01-q21i8",
      "evidenceId": "c1-01-q21p5",
      "type": "Evidence",
      "stem": "What did the photograph support most directly?",
      "options": [
        "The intended meaning of the disputed word",
        "The absence of a bell at the depot",
        "A historical link between Belle and the market",
        "The date on which the interview took place"
      ],
      "answer": 2,
      "explainVi": "Ảnh chứng thực liên hệ của Belle với chợ, không chứng minh lời nói hôm đó chỉ ai."
    },
    {
      "qNum": 30,
      "id": "c1-01-q21i9",
      "evidenceId": "c1-01-q21p5",
      "type": "Attitude",
      "stem": "How would the archivist defend retaining both readings?",
      "options": [
        "It gives each volunteer an equal vote forever",
        "It treats all interpretations as equally probable",
        "It postpones digitisation until proof arrives",
        "It keeps distinct questions about evidence separate"
      ],
      "answer": 3,
      "explainVi": "Lời kết phân biệt bằng chứng về thực tế lịch sử và bằng chứng về ý của một phát ngôn."
    }
  ]
});
}

{
  const exam = window.VSTEP_EXAMS_C1.find(e => e.id === "c1-01");
  exam.reading = [exam.reading].flat().concat({
  "title": "The work inside a clean table",
  "topicVi": "Giả định trong dữ liệu giá thuê",
  "wordCount": 521,
  "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"c1-01-q31p1\">At the foot of a published map of local rents, a line of small print thanked the volunteers who had collected the figures. There was no space to describe what collecting them involved. A volunteer seeing a flat advertised twice had to decide whether the second notice concerned the same flat at a different price or an identical flat upstairs. Someone else had to decide whether a room described as a studio but sharing a kitchen belonged with studios or with rooms. By the time the figures reached the analyst, these choices appeared as tidy rows. Their tidiness made comparison possible, but it also made the choices themselves unusually easy to forget.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"c1-01-q31p2\">The analyst's first map suggested that rents near the station had fallen. A volunteer remembered removing several advertisements from that area because they quoted weekly prices without saying whether bills were included. Similar advertisements outside the centre had specified the bills and consequently remained in the table. The volunteer did not claim that removing the notices had caused the apparent fall. Their prices might have been high or low. What she disputed was the assumption that applying one rule everywhere guaranteed comparable coverage everywhere. A rule can be perfectly uniform while the circumstances in which it operates vary systematically from street to street.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"c1-01-q31p3\">One response was to preserve every entry and let future users decide what to exclude. This had an attractive sound of openness. Yet an address that appeared three times under slightly different spellings would then count three times unless every user repeated the volunteers' work. Nor would a doubtful entry announce why it was doubtful. Returning to the original notices was sometimes impossible because landlords removed them as soon as a room was taken. Keeping everything without keeping the grounds for a decision could leave a future analyst with more material and fewer practical means of assessing it.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"c1-01-q31p4\">Instead the volunteers tried recording reasons beside a limited set of decisions. They first wrote a note for every doubtful case, but the task soon consumed the evenings in which they normally collected new listings. The group then concentrated on decisions likely to affect a comparison: uncertain duplicates, bills whose treatment was unclear and rooms that changed category depending on the definition chosen. A routine spelling correction did not require a paragraph. An entry whose inclusion moved a whole street from one colour band to another did. This priority reflected the purpose of the map, rather than a universal ranking of which uncertainties mattered most.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"c1-01-q31p5\">On the revised map the area near the station appeared in two shades. One showed the result using only entries with clearly stated bills; the other showed how the result changed under a stated alternative treatment. Visitors occasionally asked which shade was the real one. The analyst replied that neither could stand for a complete survey of what tenants actually paid. Both were summaries of advertised rents under particular decisions. That reply sounded less satisfying than pointing to a single colour. It was considerably more useful to a housing group deciding whether the map justified sending someone to investigate conditions near the station.</mark></p>",
  "questions": [
    {
      "qNum": 31,
      "id": "c1-01-q31i0",
      "evidenceId": "c1-01-q31p1",
      "type": "Inference",
      "stem": "What disappears most readily when a table looks tidy?",
      "options": [
        "The ability to compare rows",
        "All evidence of duplicate advertisements",
        "The judgement involved in constructing categories",
        "The names of every neighbourhood"
      ],
      "answer": 2,
      "explainVi": "Dòng dữ liệu sạch làm những lựa chọn phân loại trước đó khó thấy."
    },
    {
      "qNum": 32,
      "id": "c1-01-q31i1",
      "evidenceId": "c1-01-q31p1",
      "type": "Detail",
      "stem": "What ambiguity does the shared kitchen illustrate?",
      "options": [
        "Whether an advertised unit belongs in a category",
        "Whether tenants have paid rent",
        "Whether a flat has been listed twice",
        "Whether a station is within walking distance"
      ],
      "answer": 0,
      "explainVi": "Phòng mang tên studio nhưng dùng chung bếp khiến việc phân loại không hiển nhiên."
    },
    {
      "qNum": 33,
      "id": "c1-01-q31i2",
      "evidenceId": "c1-01-q31p2",
      "type": "Reasoning",
      "stem": "What did the volunteer actually challenge?",
      "options": [
        "The claim that excluded listings all had high rents",
        "The claim that the station area had become dearer",
        "The conversion of weekly rents to monthly figures",
        "The claim that uniform rules imply equal coverage"
      ],
      "answer": 3,
      "explainVi": "Cô phản đối suy luận từ quy tắc đồng nhất sang độ bao phủ đồng nhất."
    },
    {
      "qNum": 34,
      "id": "c1-01-q31i3",
      "evidenceId": "c1-01-q31p2",
      "type": "Qualification",
      "stem": "Why refrain from attributing the apparent fall to exclusions?",
      "options": [
        "The original map showed no fall",
        "The missing prices could pull the result in either direction",
        "All missing notices concerned studios",
        "The volunteer had included every notice"
      ],
      "answer": 1,
      "explainVi": "Giá bị loại có thể cao hoặc thấp nên chưa biết hướng ảnh hưởng."
    },
    {
      "qNum": 35,
      "id": "c1-01-q31i4",
      "evidenceId": "c1-01-q31p3",
      "type": "Implication",
      "stem": "How could a policy of retaining everything distort later analysis?",
      "options": [
        "Repeated listings could receive extra weight",
        "Future users would necessarily exclude all studios",
        "The oldest listings would automatically disappear",
        "It would prevent future reclassification"
      ],
      "answer": 0,
      "explainVi": "Các địa chỉ viết khác nhau có thể bị tính nhiều lần."
    },
    {
      "qNum": 36,
      "id": "c1-01-q31i5",
      "evidenceId": "c1-01-q31p3",
      "type": "Evidence",
      "stem": "What made retrospective checking difficult?",
      "options": [
        "Volunteers had withheld their names",
        "The map had no spelling corrections",
        "Original adverts could cease to be accessible",
        "Landlords refused to quote weekly rates"
      ],
      "answer": 2,
      "explainVi": "Chủ nhà gỡ thông báo khi tìm được người thuê."
    },
    {
      "qNum": 37,
      "id": "c1-01-q31i6",
      "evidenceId": "c1-01-q31p4",
      "type": "Method",
      "stem": "Why did the group narrow its note-taking?",
      "options": [
        "All doubtful cases had already been resolved",
        "Users wanted the original map restored",
        "The software limited each note to one sentence",
        "Extensive documentation displaced collection work"
      ],
      "answer": 3,
      "explainVi": "Viết hết hồ sơ nghi vấn chiếm những tối vốn dành để thu tin mới."
    },
    {
      "qNum": 38,
      "id": "c1-01-q31i7",
      "evidenceId": "c1-01-q31p4",
      "type": "Inference",
      "stem": "What determined whether an uncertainty deserved a fuller account?",
      "options": [
        "Its likely effect on the intended comparison",
        "The number of words in the listing",
        "The volunteer's length of service",
        "Whether the landlord lived locally"
      ],
      "answer": 0,
      "explainVi": "Nhóm ưu tiên quyết định có thể làm đổi so sánh, như đổi màu cả phố."
    },
    {
      "qNum": 39,
      "id": "c1-01-q31i8",
      "evidenceId": "c1-01-q31p5",
      "type": "Interpretation",
      "stem": "What do the two shades represent?",
      "options": [
        "Advertised rents versus verified payments",
        "Old rents versus future forecasts",
        "Results under alternative treatments of the evidence",
        "Two independent surveys of tenants"
      ],
      "answer": 2,
      "explainVi": "Hai màu diễn tả hai cách xử lý tin có phí dịch vụ không rõ."
    },
    {
      "qNum": 40,
      "id": "c1-01-q31i9",
      "evidenceId": "c1-01-q31p5",
      "type": "Purpose",
      "stem": "What use of the map does the ending endorse?",
      "options": [
        "Settling exactly what each tenant pays",
        "Selecting the more attractive shade as correct",
        "Replacing local enquiries with a universal measure",
        "Identifying a question worth investigating on the ground"
      ],
      "answer": 3,
      "explainVi": "Nhóm nhà ở dùng bản đồ để quyết định có cần đi xác minh hay không."
    }
  ]
});
}

{
  const exam = window.VSTEP_EXAMS_C1.find(e => e.id === "c1-01");
  const additions = [
  {
    "part": 0,
    "id": "c1-01-ext-l0",
    "title": "Dataset release",
    "lines": [
      {
        "speaker": "Curator",
        "en": "The sample on today's programme is cleared for teaching. That permission follows the sample, not the full collection from which we drew it. If your handout includes even one additional interview, send us the revised list before circulating it.",
        "vi": "Mẫu trong chương trình hôm nay được phép dùng để dạy. Quyền đó chỉ áp dụng cho mẫu, không bao gồm cả bộ. Nếu tài liệu có thêm dù chỉ một cuộc phỏng vấn, hãy gửi lại danh sách trước khi phát."
      }
    ],
    "questions": [
      {
        "qNum": 13,
        "stem": "What triggers another permissions check?",
        "options": [
          "Changing the order of sampled interviews",
          "Teaching the sample a second time",
          "Removing one item from the handout",
          "Adding material outside the approved sample"
        ],
        "answer": 3,
        "explainVi": "Phải gửi lại danh sách nếu thêm một phỏng vấn ngoài mẫu."
      }
    ]
  },
  {
    "part": 0,
    "id": "c1-01-ext-l1",
    "title": "Poster session",
    "lines": [
      {
        "speaker": "Chair",
        "en": "Your poster may remain in the hall tomorrow, but the discussion attached to it counts towards assessment only this afternoon. Leaving a voice recording is welcome as a courtesy to later visitors; it cannot substitute for answering today's questions.",
        "vi": "Áp phích có thể để đến mai nhưng chỉ thảo luận chiều nay được đánh giá. Bản ghi âm giúp khách tới sau chứ không thay việc trả lời hôm nay."
      }
    ],
    "questions": [
      {
        "qNum": 14,
        "stem": "Which distinction does the chair make?",
        "options": [
          "Later access differs from assessed participation",
          "Recording is preferred to live discussion",
          "Poster design outweighs discussion",
          "Assessment continues as long as a poster remains"
        ],
        "answer": 0,
        "explainVi": "Áp phích và ghi âm vẫn có ích sau buổi, còn đánh giá cần đối đáp chiều nay."
      }
    ]
  },
  {
    "part": 0,
    "id": "c1-01-ext-l2",
    "title": "Blind review",
    "lines": [
      {
        "speaker": "Editor",
        "en": "Please remove your name from the review copy but leave the name of the archive in your methods section. We recognise that an expert might guess your identity. Removing the archive would make the account impossible to evaluate, which is the greater difficulty here.",
        "vi": "Hãy bỏ tên tác giả trên bản phản biện nhưng giữ tên kho tư liệu. Chuyên gia có thể đoán ra tác giả; tuy nhiên bỏ tên kho thì không đánh giá được phương pháp, vấn đề này lớn hơn."
      }
    ],
    "questions": [
      {
        "qNum": 15,
        "stem": "Why retain the archive name despite anonymous review?",
        "options": [
          "It guarantees anonymity",
          "The archive employs every reviewer",
          "Its methodological value outweighs a risk of identification",
          "The author has waived review"
        ],
        "answer": 2,
        "explainVi": "Biên tập viên ưu tiên đủ thông tin thẩm định dù thừa nhận rủi ro đoán danh tính."
      }
    ]
  },
  {
    "part": 0,
    "id": "c1-01-ext-l3",
    "title": "Transcription booth",
    "lines": [
      {
        "speaker": "Technician",
        "en": "A green light means the booth is recording, not that sound is reaching it. Before your guest arrives, play back a sentence you have just recorded. A moving counter alone told last week's interviewer remarkably little.",
        "vi": "Đèn xanh chỉ báo máy đang ghi, không chứng minh thu được âm. Hãy phát lại một câu vừa ghi trước khi khách tới. Tuần trước bộ đếm vẫn chạy nhưng không giúp người phỏng vấn biết chất lượng thu."
      }
    ],
    "questions": [
      {
        "qNum": 16,
        "stem": "Which check supplies the evidence the technician wants?",
        "options": [
          "Seeing elapsed time increase",
          "Watching for a green lamp",
          "Asking the guest to speak louder first",
          "Listening to the test capture"
        ],
        "answer": 3,
        "explainVi": "Phát lại mới xác nhận câu nói thực sự được thu."
      }
    ]
  },
  {
    "part": 0,
    "id": "c1-01-ext-l4",
    "title": "Award shortlist",
    "lines": [
      {
        "speaker": "Secretary",
        "en": "We've invited comments on factual errors in the shortlist, rather than on its order. In fact the names appear alphabetically. A correction may alter eligibility, but moving a name higher on the page would confer no advantage.",
        "vi": "Chúng tôi nhận phản ánh lỗi thông tin trong danh sách, không xét vị trí. Danh sách xếp theo bảng chữ cái. Sửa dữ kiện có thể đổi tư cách dự xét nhưng đưa tên lên trên không mang lợi thế."
      }
    ],
    "questions": [
      {
        "qNum": 17,
        "stem": "What would be relevant feedback?",
        "options": [
          "A request to promote the strongest name to first place",
          "Evidence that a listed candidate fails a requirement",
          "A preferred order for the interviews",
          "An argument that the final name is disadvantaged"
        ],
        "answer": 1,
        "explainVi": "Sai dữ kiện ảnh hưởng tư cách thuộc phạm vi góp ý; vị trí chỉ theo chữ cái."
      }
    ]
  },
  {
    "part": 1,
    "id": "c1-01-ext-l5",
    "title": "The fluent answer",
    "lines": [
      {
        "speaker": "Mira",
        "en": "The students rated the assistant highly for explanations. Shall we say it improved their understanding?",
        "vi": "Sinh viên đánh giá cao lời giải thích của trợ lý. Ta viết nó cải thiện hiểu biết nhé?"
      },
      {
        "speaker": "Ian",
        "en": "I'd say they liked the explanations. They rated them before attempting anything independently. A fluent explanation can feel like an ability you haven't actually acquired.",
        "vi": "Nên nói họ thích lời giải. Họ chấm trước khi tự làm. Lời giải trôi chảy dễ cho cảm giác mình đã có khả năng dù chưa có."
      },
      {
        "speaker": "Mira",
        "en": "Then I'll use the exercise at the end. It asks them to repeat the example with different numbers.",
        "vi": "Vậy dùng bài cuối, yêu cầu lặp ví dụ với số khác."
      },
      {
        "speaker": "Ian",
        "en": "That would test something, certainly. But the claim in the abstract is that they can choose a method. If the exercise tells them which method to apply, we're giving away the very decision we claim they've learned.",
        "vi": "Có kiểm tra một phần. Nhưng tóm tắt nói họ biết chọn phương pháp. Nếu đề chỉ sẵn phương pháp, ta đã cho luôn quyết định mà mình nói họ học được."
      },
      {
        "speaker": "Mira",
        "en": "I'll keep the ratings as a measure of reception and add an unfamiliar problem without a method label. A poor result won't tell us the explanations were disliked; it will answer a different question.",
        "vi": "Mình giữ đánh giá để đo mức đón nhận, thêm bài lạ không ghi phương pháp. Làm kém không có nghĩa họ không thích lời giải mà trả lời câu hỏi khác."
      }
    ],
    "questions": [
      {
        "qNum": 18,
        "stem": "What conclusion does Ian initially consider warranted?",
        "options": [
          "Students acquired a transferable method",
          "Students preferred independent work",
          "Students responded favourably to the explanations",
          "Students rated their own test performance"
        ],
        "answer": 2,
        "explainVi": "Đánh giá trước thực hành chỉ cho thấy mức đón nhận tích cực."
      },
      {
        "qNum": 19,
        "stem": "What does Ian imply about fluency?",
        "options": [
          "It may disguise the gap between following and doing",
          "It makes a method impossible to repeat",
          "It indicates an independent solution",
          "It is irrelevant to the learning experience"
        ],
        "answer": 0,
        "explainVi": "Lời giải dễ theo dõi có thể tạo cảm giác đã biết tự làm."
      },
      {
        "qNum": 20,
        "stem": "Why is changing the numbers insufficient for the abstract's claim?",
        "options": [
          "The original example contained errors",
          "Students know how ratings are calculated",
          "All numerical changes alter difficulty",
          "The exercise still chooses the method for students"
        ],
        "answer": 3,
        "explainVi": "Khẳng định là tự chọn cách làm nhưng bài vẫn nêu sẵn cách."
      },
      {
        "qNum": 21,
        "stem": "How will Mira interpret a weak unfamiliar-problem result?",
        "options": [
          "As grounds to delete the original ratings",
          "As proof students misunderstood the survey",
          "As evidence about performance distinct from liking",
          "As proof the unfamiliar task is unfair"
        ],
        "answer": 2,
        "explainVi": "Hai phép đo trả lời hai câu hỏi khác nhau."
      }
    ]
  },
  {
    "part": 1,
    "id": "c1-01-ext-l6",
    "title": "An interview code",
    "lines": [
      {
        "speaker": "Ana",
        "en": "I've marked every pause in the interviews as hesitation. It gives us something countable, which the reviewers wanted.",
        "vi": "Mình mã hóa mọi chỗ ngừng là do dự. Như thế có cái đếm được theo yêu cầu phản biện."
      },
      {
        "speaker": "Duc",
        "en": "Listen to the third one. The speaker pauses because a trolley passes. Our label assigns her an attitude she may never have held.",
        "vi": "Nghe đoạn ba. Người nói dừng vì xe đẩy đi qua. Nhãn đang gán cho cô một thái độ có thể không tồn tại."
      },
      {
        "speaker": "Ana",
        "en": "We could delete every pause accompanied by noise.",
        "vi": "Hay bỏ mọi chỗ ngừng kèm tiếng động."
      },
      {
        "speaker": "Duc",
        "en": "That assumes noise and uncertainty never coincide. Why not record the pause and audible event separately, then distinguish our interpretation from both?",
        "vi": "Thế lại giả định ồn và thiếu chắc chắn không bao giờ trùng nhau. Hãy ghi chỗ ngừng và sự kiện nghe thấy riêng rồi tách nhận định khỏi cả hai."
      },
      {
        "speaker": "Ana",
        "en": "Our figures will be harder to summarise.",
        "vi": "Số liệu sẽ khó tóm tắt hơn."
      },
      {
        "speaker": "Duc",
        "en": "Granted. But when two coders disagree we'll be able to ask whether they heard different things or interpreted the same thing differently. At present both disagreements look identical.",
        "vi": "Đúng. Nhưng khi hai người bất đồng ta sẽ biết họ nghe khác nhau hay diễn giải cùng âm khác nhau. Giờ hai dạng bất đồng nhìn giống hệt."
      }
    ],
    "questions": [
      {
        "qNum": 22,
        "stem": "What motivated Ana's original coding decision?",
        "options": [
          "A demand for a quantifiable feature",
          "A request to exclude all noise",
          "Evidence that pauses always express doubt",
          "A disagreement over interview length"
        ],
        "answer": 0,
        "explainVi": "Phản biện muốn có thứ đếm được."
      },
      {
        "qNum": 23,
        "stem": "What is Duc's objection to the label on interview three?",
        "options": [
          "It omits the precise duration of the trolley noise",
          "It turns an observation into an unsupported mental-state claim",
          "It describes the interviewer's reaction",
          "It counts the same speaker twice"
        ],
        "answer": 1,
        "explainVi": "Dừng khi xe đi qua không chứng minh người nói do dự."
      },
      {
        "qNum": 24,
        "stem": "Why reject automatic deletion of noisy pauses?",
        "options": [
          "Noise is always evidence of uncertainty",
          "Removing pauses would shorten the interviews",
          "The reviewers requested identical totals",
          "A speaker could be both uncertain and interrupted"
        ],
        "answer": 3,
        "explainVi": "Hai hiện tượng có thể đồng thời xảy ra."
      },
      {
        "qNum": 25,
        "stem": "What benefit does Duc set against a less simple summary?",
        "options": [
          "Disagreements can be traced to observation or interpretation",
          "All coders will reach the same conclusion",
          "The figures will contain fewer pauses",
          "External reviewers can skip the recordings"
        ],
        "answer": 0,
        "explainVi": "Tách lớp dữ liệu giúp định vị nguồn bất đồng."
      }
    ]
  },
  {
    "part": 2,
    "id": "c1-01-ext-l7",
    "title": "The prize for the fastest answer",
    "lines": [
      {
        "speaker": "Lecturer",
        "en": "At a student contest I helped judge, competitors answered questions against a clock. We advertised the winner as the most resourceful researcher. Then a librarian asked what we meant by resourceful. In the final round a contestant recognised a quotation and typed the author's name immediately. Another checked two catalogues and discovered that the quotation appeared under different names. By then the clock had run out. The first answer matched our key. Was it better research? Possibly: recognition can reflect years of reading. But the contest had given the second student no way to earn credit for a justified reservation. We considered removing the clock, until the librarian reminded us that some real enquiries do have deadlines. The next year we kept one timed round and introduced a second round in which contestants submitted a short account of their checks. Crucially, a long list of searches earned nothing by itself. A single well-chosen comparison might settle a question more convincingly than an afternoon of browsing. The two results appeared separately. A newspaper still asked for a single winner. We gave them the contest rules and both names. That may make a poor headline, but the choice of what to combine was precisely the judgement we wanted readers to notice.",
        "vi": "Trong cuộc thi sinh viên tôi chấm, thí sinh trả lời có tính giờ. Chúng tôi gọi người thắng là nhà nghiên cứu tháo vát nhất. Một thủ thư hỏi tháo vát nghĩa gì. Ở vòng cuối một người nhận ra trích dẫn và gõ tên tác giả ngay. Người khác tra hai mục lục, thấy trích dẫn mang hai tên khác nhau nhưng đã hết giờ. Câu đầu khớp đáp án. Có thể đó là nghiên cứu tốt vì nhận ra nhờ nhiều năm đọc. Nhưng cuộc thi không cho người thứ hai điểm vì nghi vấn có căn cứ. Định bỏ đồng hồ thì thủ thư nhắc có yêu cầu thực tế cần hạn chót. Năm sau giữ một vòng tính giờ, thêm vòng trình bày cách kiểm tra. Danh sách tìm kiếm dài tự nó không được điểm; một so sánh đúng chỗ có thể thuyết phục hơn cả buổi lướt. Hai kết quả công bố riêng. Khi báo muốn một người thắng duy nhất, chúng tôi gửi thể lệ và cả hai tên để người đọc thấy quyết định gộp tiêu chí cũng là một phán đoán."
      }
    ],
    "questions": [
      {
        "qNum": 26,
        "stem": "What prompted reconsideration of the prize's description?",
        "options": [
          "A timing device that failed in the final",
          "A demand to disqualify the first contestant",
          "A question about the quality it purported to measure",
          "A complaint that the quotation was invented"
        ],
        "answer": 2,
        "explainVi": "Thủ thư chất vấn nghĩa của phẩm chất tháo vát mà giải tự nhận đo."
      },
      {
        "qNum": 27,
        "stem": "Why does the lecturer concede that recognition may count?",
        "options": [
          "It proves the rival catalogue is wrong",
          "It is the only useful response to a deadline",
          "It makes checking sources unnecessary",
          "It can embody accumulated reading experience"
        ],
        "answer": 3,
        "explainVi": "Nhận ra nhanh có thể nhờ nhiều năm đọc."
      },
      {
        "qNum": 28,
        "stem": "What did the initial scoring overlook?",
        "options": [
          "Time saved by immediate recall",
          "Merit in an evidence-based qualification",
          "The need for a published answer key",
          "Whether either student attended the final"
        ],
        "answer": 1,
        "explainVi": "Thí sinh phát hiện hai tên nhưng không có cách nhận điểm cho nghi vấn."
      },
      {
        "qNum": 29,
        "stem": "What would earn credit in the new verification round?",
        "options": [
          "A check that materially resolves the issue",
          "The highest number of catalogues opened",
          "The most time spent browsing",
          "An answer matching the fastest contestant"
        ],
        "answer": 0,
        "explainVi": "Chất lượng so sánh có giá trị, không phải độ dài danh sách thao tác."
      },
      {
        "qNum": 30,
        "stem": "What is implied by sending the newspaper both names?",
        "options": [
          "The judges had lost the official ranking",
          "The newspaper was expected to run a third round",
          "Combining distinct results requires a value judgement",
          "Both students answered at identical speeds"
        ],
        "answer": 2,
        "explainVi": "Người nói muốn độc giả thấy việc gộp các tiêu chí cần quyết định chủ quan."
      }
    ]
  },
  {
    "part": 2,
    "id": "c1-01-ext-l8",
    "title": "The missing margin",
    "lines": [
      {
        "speaker": "Researcher",
        "en": "While digitising exercise books, we cropped each page to the rectangle containing the final answer. It made the files smaller and kept the handwriting easy to read on phones. A teacher then asked for the margins. She wanted to see an abandoned drawing beside an otherwise correct answer. My first reaction was that an abandoned drawing was an unreliable account of a pupil's reasoning. She agreed, which rather surprised me. What interested her was precisely the possibility that two pupils reaching the same answer had tried different representations. The sketch would give her a question to ask them; it would not answer that question on their behalf. Restoring the whole page to public view raised another issue. Some margins contained names of friends who had never agreed to appear in the collection. We therefore kept a restricted original and prepared a separate view for teaching, masking identifying details while preserving the position and sequence of the marks. This took more time than our first plan and still lost something: a masked word may have mattered to the writer. Our catalogue consequently describes what was removed. Without that note a tidy white square might be taken for a silence belonging to the pupil, when it was actually a decision belonging to us.",
        "vi": "Khi số hóa vở bài tập chúng tôi cắt mỗi trang còn vùng đáp án cuối để giảm dung lượng và dễ đọc trên điện thoại. Một giáo viên xin xem lề có hình vẽ bị bỏ cạnh đáp án đúng. Tôi nghĩ hình bỏ dở không phản ánh chắc chắn lập luận của học sinh. Cô đồng ý, làm tôi ngạc nhiên: cô muốn xem liệu hai em cùng đáp án đã thử biểu diễn khác nhau không. Hình vẽ gợi câu hỏi để hỏi học sinh chứ không trả lời thay. Đưa cả trang ra công khai lại gặp tên bạn bè chưa đồng ý tham gia. Chúng tôi giữ bản gốc hạn chế và làm bản dạy học che thông tin định danh nhưng giữ vị trí và trình tự nét. Tốn công mà vẫn mất vài ý nghĩa vì từ bị che có thể quan trọng với người viết. Mục lục vì vậy ghi rõ thứ đã bỏ để ô trắng do người biên tập tạo ra không bị hiểu nhầm là sự im lặng của học sinh."
      }
    ],
    "questions": [
      {
        "qNum": 31,
        "stem": "What practical consideration shaped the initial crops?",
        "options": [
          "A request from the pupils' friends",
          "A presumption that all answers were correct",
          "A need to preserve every sketch",
          "Legibility on small screens"
        ],
        "answer": 3,
        "explainVi": "Cắt vùng đáp án giúp tệp nhỏ và dễ đọc trên điện thoại."
      },
      {
        "qNum": 32,
        "stem": "What surprised the researcher about the teacher?",
        "options": [
          "She accepted the sketch's limits as evidence",
          "She preferred small files to whole pages",
          "She could identify the pupil from handwriting",
          "She rejected the final answer as incorrect"
        ],
        "answer": 0,
        "explainVi": "Cô đồng ý hình vẽ không tự chứng minh quá trình suy nghĩ."
      },
      {
        "qNum": 33,
        "stem": "Which use of the sketch did the teacher envisage?",
        "options": [
          "Assigning a definitive reasoning score",
          "Replacing discussion with visual analysis",
          "Prompting a follow-up enquiry with the pupil",
          "Deciding which classmate drew it"
        ],
        "answer": 2,
        "explainVi": "Hình gợi câu hỏi để hỏi lại chứ không trả lời thay."
      },
      {
        "qNum": 34,
        "stem": "Why maintain different versions of a page?",
        "options": [
          "To compare different camera resolutions",
          "To give each pupil an independently graded copy",
          "To remove every uncertain mark from the original",
          "To reconcile teaching value with third-party privacy"
        ],
        "answer": 3,
        "explainVi": "Bản gốc hạn chế và bản dạy che tên giúp giữ ích lợi mà bảo vệ người ngoài."
      },
      {
        "qNum": 35,
        "stem": "What misconception is the catalogue note designed to prevent?",
        "options": [
          "Attributing an editorial omission to the original writer",
          "Assuming the teacher corrected the final result",
          "Mistaking one pupil's name for another",
          "Believing a large file is harder to search"
        ],
        "answer": 0,
        "explainVi": "Khoảng trắng do che sửa có thể bị tưởng là học sinh không viết gì."
      }
    ]
  }
];
  for (const {part,...rec} of additions) exam.listening[part].recordings.push(rec);
  exam.listening.forEach((p,i)=>{p.partLabel=["Part 1 • Thông báo","Part 2 • Hội thoại","Part 3 • Bài nói"][i];});
}

{
  const exam = window.VSTEP_EXAMS_C1.find(e => e.id === "c1-02");
  exam.reading = [exam.reading].flat().concat({
  "title": "A river in two ledgers",
  "topicVi": "Hạch toán nước trong lưu vực",
  "wordCount": 524,
  "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"c1-02-q11p1\">When the Vale board announced that a factory had cut its summer water use in half, the photograph beside the announcement showed a shallow river running over pale stones. Readers understandably assumed that more water would now reach that particular stretch. The board had good evidence about the factory: a meter at its intake recorded half as much water passing through the gate as before. What it lacked was a corresponding measurement beside the pale stones. Between the gate and those stones lay several other users and, more importantly, the pipe through which the factory had formerly returned much of the water it took.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"c1-02-q11p2\">The factory had installed equipment that allowed the same water to circulate through its cooling system several times. Previously, cool water entered at one end and most of it left at the other, warmer but still flowing. Under the new arrangement less water entered, but less came out as well. This did not make the investment worthless. A smaller volume of warm discharge might itself matter to river life. It did mean that the fall at the intake could not simply be read as an equal rise downstream. The two figures belonged to different accounts, though both were commonly described as water saved.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"c1-02-q11p3\">A residents' group asked why the board did not just compare the river before and after installation. The engineer welcomed the question but hesitated over the word just. During the previous summer, a temporary barrier upstream had been removed and rain had fallen on fewer days but in heavier bursts. Even a perfectly maintained gauge beside the stones would record the combined effects of these changes. A nearby branch of the river without a factory might provide a comparison, provided it responded similarly to rain. Choosing it because it happened to support the board's announcement would defeat the purpose of having a comparison in the first place.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"c1-02-q11p4\">The discussion changed when a grower further downstream described the timing of his irrigation. He was concerned less with the total volume passing his land in a month than with whether water reached him on the two mornings when his cooperative could operate its shared pump. A monthly average that looked satisfactory to the board could conceal a serious difficulty for him. Conversely, an improvement on those two mornings might be valuable to the cooperative without making a visible difference to the monthly total. His intervention did not overturn the engineer's measurements; it supplied a reason to measure at another interval.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"c1-02-q11p5\">The board eventually published a revised account. It retained the clear statement about withdrawals, listed reduced warm discharge as a separate possible benefit and marked the downstream change as a question still under investigation. Some members objected that the revised headline sounded less decisive than the original. The residents' group preferred it for precisely that reason. They could now see which improvement had been observed, which was plausible and which required another season of evidence. That distinction also made it possible to support the factory's investment while asking whether the next public grant should go to the same kind of equipment or to better information about the river itself.</mark></p>",
  "questions": [
    {
      "qNum": 11,
      "id": "c1-02-q11i0",
      "evidenceId": "c1-02-q11p1",
      "type": "Implication",
      "stem": "Why might the accompanying photograph mislead readers?",
      "options": [
        "It conceals the existence of a meter",
        "It depicts an entirely different season as summer",
        "It invites a local inference the intake meter cannot establish",
        "It shows that the stones had been moved"
      ],
      "answer": 2,
      "explainVi": "Ảnh gợi nước sẽ tăng ngay ở đoạn sông đó dù đồng hồ chỉ đo lượng lấy vào."
    },
    {
      "qNum": 12,
      "id": "c1-02-q11i1",
      "evidenceId": "c1-02-q11p1",
      "type": "Detail",
      "stem": "Which feature between the two locations complicates the inference most directly?",
      "options": [
        "A pipe returning water to the river",
        "A new gauge on the stones",
        "A gate preventing all withdrawals",
        "A pump owned by the board"
      ],
      "answer": 0,
      "explainVi": "Nước trước kia quay lại qua ống xả nên giảm đầu vào chưa cho biết thay đổi ròng."
    },
    {
      "qNum": 13,
      "id": "c1-02-q11i2",
      "evidenceId": "c1-02-q11p2",
      "type": "Reasoning",
      "stem": "Why might the investment still benefit river life?",
      "options": [
        "It guarantees a cooler river in every month",
        "The factory now returns more water than it takes",
        "The same water no longer circulates",
        "The volume of warmed water discharged may decline"
      ],
      "answer": 3,
      "explainVi": "Tác giả nêu lợi ích có thể có từ giảm nước ấm xả ra."
    },
    {
      "qNum": 14,
      "id": "c1-02-q11i3",
      "evidenceId": "c1-02-q11p2",
      "type": "Reference",
      "stem": "What are the “different accounts” concerned with?",
      "options": [
        "Cooling costs and staff wages",
        "Water withdrawn and water available downstream",
        "Warm and cold rainfall",
        "Private and publicly owned factories"
      ],
      "answer": 1,
      "explainVi": "Hai đại lượng là nước lấy ở cổng và thay đổi lượng nước hạ lưu."
    },
    {
      "qNum": 15,
      "id": "c1-02-q11i4",
      "evidenceId": "c1-02-q11p3",
      "type": "Attitude",
      "stem": "Why does the engineer hesitate over “just”?",
      "options": [
        "A time comparison would mix several influences",
        "The gauge would be too difficult to maintain",
        "The residents had selected a false photograph",
        "Only rainfall totals were legally relevant"
      ],
      "answer": 0,
      "explainVi": "Dỡ đập tạm và thay đổi mưa diễn ra đồng thời."
    },
    {
      "qNum": 16,
      "id": "c1-02-q11i5",
      "evidenceId": "c1-02-q11p3",
      "type": "Method",
      "stem": "What would undermine a comparison with another branch?",
      "options": [
        "Checking whether rainfall affects both similarly",
        "Choosing somewhere without a factory",
        "Selecting it because its outcome favours the announcement",
        "Collecting measurements in the same season"
      ],
      "answer": 2,
      "explainVi": "Chọn theo kết quả mong muốn làm mất ý nghĩa đối chứng."
    },
    {
      "qNum": 17,
      "id": "c1-02-q11i6",
      "evidenceId": "c1-02-q11p4",
      "type": "Distinction",
      "stem": "Why could a satisfactory monthly figure disappoint the grower?",
      "options": [
        "It excludes all water used for irrigation",
        "It measures only water inside the factory",
        "His cooperative can pump every morning",
        "It might mask scarcity during his access window"
      ],
      "answer": 3,
      "explainVi": "Hợp tác xã chỉ được vận hành bơm hai buổi sáng cụ thể."
    },
    {
      "qNum": 18,
      "id": "c1-02-q11i7",
      "evidenceId": "c1-02-q11p4",
      "type": "Function",
      "stem": "What does the grower's intervention add?",
      "options": [
        "A purpose for examining a finer timescale",
        "Proof that the meter is broken",
        "A reason to abandon all monthly records",
        "Evidence that the grant must be withdrawn"
      ],
      "answer": 0,
      "explainVi": "Nhu cầu thực làm rõ vì sao cần khoảng đo khác."
    },
    {
      "qNum": 19,
      "id": "c1-02-q11i8",
      "evidenceId": "c1-02-q11p5",
      "type": "Evidence",
      "stem": "Which benefit did the revised account present as observed?",
      "options": [
        "An increase at the pale stones",
        "A measured recovery in river life",
        "A reduction in withdrawals",
        "A more reliable pumping schedule"
      ],
      "answer": 2,
      "explainVi": "Đồng hồ xác nhận lượng lấy giảm; các lợi ích khác được phân theo mức chứng cứ."
    },
    {
      "qNum": 20,
      "id": "c1-02-q11i9",
      "evidenceId": "c1-02-q11p5",
      "type": "Inference",
      "stem": "What decision does the revised account make easier to debate?",
      "options": [
        "Whether the original meter should be discarded",
        "Whether every factory must abandon cooling",
        "Whether residents should replace the board",
        "Whether future funding should prioritise equipment or knowledge"
      ],
      "answer": 3,
      "explainVi": "Minh bạch mức chứng cứ cho phép thảo luận đầu tư tiếp vào thiết bị hay đo đạc."
    }
  ]
});
}

{
  const exam = window.VSTEP_EXAMS_C1.find(e => e.id === "c1-02");
  exam.reading = [exam.reading].flat().concat({
  "title": "A chair with a return address",
  "topicVi": "Tái sử dụng và giá trị của khả năng sửa chữa",
  "wordCount": 546,
  "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"c1-02-q21p1\">When East Yard College ordered chairs for its new studios, the supplier offered to take each chair back whenever the college no longer wanted it. The brochure called this a circular arrangement and showed an arrow running from a classroom back to the factory. To the purchasing officer the arrow was reassuring. Too many old chairs had accumulated in a storeroom because nobody knew which replacement feet would fit them. A named destination seemed a considerable advance. A technician who repaired the college furniture noticed something else about the drawing: the arrow began with a chair leaving the classroom, as if departure were the natural beginning of its useful second life.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"c1-02-q21p2\">The technician asked to see a returned chair. At the factory she found several with stained seats but sound frames. Removing the seat required a special tool kept at the factory. Sending the whole chair there would certainly put it in the hands of somebody able to repair it. It would also occupy a place on a lorry on the outward journey and another on the journey back. If a technician at the college could change the seat, the same repair might require two small parcels rather than two trips by a chair. The return promise and the ability to make local repairs were therefore different benefits, though the sales material had allowed them to run together.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"c1-02-q21p3\">The supplier objected that tools alone would not settle the matter. A poorly fitted seat might loosen, and the factory would be blamed for a repair it had never inspected. The college accepted that objection and proposed training two named technicians. They would record the part used and the repair date, and send photographs when a fitting was unfamiliar. The supplier agreed to a trial on one condition: chairs with damaged frames would still be returned. The restriction disappointed a manager who wanted complete local independence. To the technician it was a useful recognition that having permission to open an object did not automatically confer the skill to judge every defect inside it.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"c1-02-q21p4\">At the end of the year the number of returns had fallen sharply. The purchasing officer initially described this as a success. Before publishing the figure, however, she remembered the chairs still locked in the old storeroom. A chair that stayed in service and a chair left unused behind a closed door both failed to appear on a return lorry. She therefore asked departments to distinguish chairs in use, chairs awaiting parts and chairs that had effectively been abandoned. The extra categories made her table longer but prevented an absence of movement from being mistaken for evidence of continued use.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"c1-02-q21p5\">The next contract retained the return address and added a commitment to supply parts for a stated period. It also gave the college the option of buying the specialist tool when the trial ended. The most significant change was easily missed in the final photograph, which again showed a neat row of chairs in a bright classroom. The college had acquired a choice about where the next decision would be made. For some chairs the best route might still lead back to the factory. For others the achievement would be that, years after delivery, the arrow in the brochure had still not needed to move.</mark></p>",
  "questions": [
    {
      "qNum": 21,
      "id": "c1-02-q21i0",
      "evidenceId": "c1-02-q21p1",
      "type": "Inference",
      "stem": "What assumption does the technician detect in the arrow?",
      "options": [
        "The college already has suitable spare feet",
        "The supplier will dispose of every chair",
        "A chair's next useful stage starts by leaving its user",
        "The storeroom is the agreed return destination"
      ],
      "answer": 2,
      "explainVi": "Mũi tên mặc định phải rời lớp mới bắt đầu vòng đời kế tiếp."
    },
    {
      "qNum": 22,
      "id": "c1-02-q21i1",
      "evidenceId": "c1-02-q21p1",
      "type": "Detail",
      "stem": "Why did the return address appeal to purchasing staff?",
      "options": [
        "Earlier furniture had lacked a clear route to resolution",
        "All old chairs had broken frames",
        "Transport had previously been free",
        "Technicians refused to inspect stored furniture"
      ],
      "answer": 0,
      "explainVi": "Ghế cũ tồn vì không rõ phụ tùng; có đầu mối tiếp nhận là tiến bộ."
    },
    {
      "qNum": 23,
      "id": "c1-02-q21i2",
      "evidenceId": "c1-02-q21p2",
      "type": "Reasoning",
      "stem": "Which benefit depends on access to the specialist tool locally?",
      "options": [
        "Guaranteeing that no seat ever loosens",
        "Returning damaged frames without charge",
        "Identifying the original supplier",
        "Avoiding shipment of the entire chair for a seat repair"
      ],
      "answer": 3,
      "explainVi": "Có dụng cụ tại trường thì thay phần ghế ngồi bằng kiện nhỏ thay vì chở cả ghế."
    },
    {
      "qNum": 24,
      "id": "c1-02-q21i3",
      "evidenceId": "c1-02-q21p2",
      "type": "Reference",
      "stem": "What had the sales material allowed to “run together”?",
      "options": [
        "Damage to frames and stains on fabric",
        "Return arrangements and local repair capability",
        "Outbound and inbound shipping prices",
        "Classroom use and workshop training"
      ],
      "answer": 1,
      "explainVi": "Cam kết nhận lại và khả năng sửa tại chỗ là hai lợi ích riêng."
    },
    {
      "qNum": 25,
      "id": "c1-02-q21i4",
      "evidenceId": "c1-02-q21p3",
      "type": "Perspective",
      "stem": "What risk concerns the supplier?",
      "options": [
        "Being held responsible for unverified workmanship",
        "The college obtaining a cheaper lorry",
        "The technicians refusing to record dates",
        "A shortage of undamaged frames"
      ],
      "answer": 0,
      "explainVi": "Nhà máy có thể bị quy trách nhiệm nếu sửa sai mà họ chưa kiểm."
    },
    {
      "qNum": 26,
      "id": "c1-02-q21i5",
      "evidenceId": "c1-02-q21p3",
      "type": "Attitude",
      "stem": "Why does the technician accept the frame restriction?",
      "options": [
        "It grants full local independence",
        "It makes training unnecessary",
        "It distinguishes access from competence to diagnose",
        "It eliminates uncertainty about every seat"
      ],
      "answer": 2,
      "explainVi": "Mở được đồ vật không đồng nghĩa đủ chuyên môn đánh giá mọi lỗi."
    },
    {
      "qNum": 27,
      "id": "c1-02-q21i6",
      "evidenceId": "c1-02-q21p4",
      "type": "Evidence",
      "stem": "Why were fewer returns ambiguous?",
      "options": [
        "The factory had changed its address",
        "More departments had bought new chairs",
        "The lorries carried only tools",
        "Idle and actively used chairs both stayed off the lorry"
      ],
      "answer": 3,
      "explainVi": "Ghế đang dùng và ghế bỏ kho đều không được trả."
    },
    {
      "qNum": 28,
      "id": "c1-02-q21i7",
      "evidenceId": "c1-02-q21p4",
      "type": "Purpose",
      "stem": "What did the new categories reveal that transport counts could not?",
      "options": [
        "The condition of the chairs' continued presence at the college",
        "The driver's route between buildings",
        "The precise cost of each repair",
        "The number of original suppliers"
      ],
      "answer": 0,
      "explainVi": "Phân biệt đang dùng, chờ phụ tùng và đã bỏ để giải thích số ghế còn ở trường."
    },
    {
      "qNum": 29,
      "id": "c1-02-q21i8",
      "evidenceId": "c1-02-q21p5",
      "type": "Detail",
      "stem": "What did the new contract add beyond a return destination?",
      "options": [
        "An indefinite guarantee against staining",
        "A requirement that every chair travel annually",
        "A time-bound parts commitment and a tool purchase option",
        "Ownership of the supplier's factory"
      ],
      "answer": 2,
      "explainVi": "Hợp đồng bổ sung thời hạn cung ứng phụ tùng và quyền chọn mua dụng cụ."
    },
    {
      "qNum": 30,
      "id": "c1-02-q21i9",
      "evidenceId": "c1-02-q21p5",
      "type": "Implication",
      "stem": "What does the final unused arrow represent?",
      "options": [
        "A supplier failing to honour a return",
        "A decision to abandon all factory repair",
        "A chair lost in the old storeroom",
        "A chair continuing to serve without a return journey"
      ],
      "answer": 3,
      "explainVi": "Với ghế còn dùng tốt nhờ sửa tại chỗ, không phải trả đi chính là kết quả mong muốn."
    }
  ]
});
}

{
  const exam = window.VSTEP_EXAMS_C1.find(e => e.id === "c1-02");
  exam.reading = [exam.reading].flat().concat({
  "title": "Renting the right to be early",
  "topicVi": "Lịch tiêu thụ điện và chính sách carbon",
  "wordCount": 528,
  "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"c1-02-q31p1\">The ovens at a small tile works could not simply be turned off at lunchtime and restarted when prices fell. A batch had to pass through a complete sequence of temperatures or the glaze would be uneven. The owner nevertheless joined an electricity trial that offered lower prices during hours when the regional network expected abundant wind generation. He could move the beginning of a batch even if he could not interrupt the middle. The trial leaflet described customers like him as flexible users. The description sounded like a property of the equipment. In his workshop, flexibility depended at least as much on who could arrive early enough to unlock the door.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"c1-02-q31p2\">During the first month the owner himself came in before dawn whenever the following day's prices were announced as favourable. The bills fell, and the network operator asked permission to use the workshop as an example in a report. The owner agreed on condition that his hours were mentioned. His sister, who kept the accounts, had noticed that a saving on electricity appeared in the ledger while the time he spent waiting for the first temperature check appeared nowhere. She did not argue that his time was worth exactly what the workshop had saved. She argued that omitting it altogether made the example difficult for another employer to interpret.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"c1-02-q31p3\">There was a second complication. Cheap periods did not always coincide with the cleanest periods. The trial price was set the previous afternoon using a forecast. On one memorable morning the expected wind arrived several hours late. The owner had followed the published signal perfectly and still started a batch when the network was drawing on other sources. It would be unfair to accuse him of ignoring the wind; he could not observe tomorrow's weather when deciding today's staff rota. It would be equally misleading to count every discounted unit he bought as a unit known to have been supplied by wind.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"c1-02-q31p4\">For the next phase, the operator proposed publishing a second record after each day, showing how actual generation had compared with the forecast. This would improve the report but could not retrospectively move a batch of tiles. A worker suggested giving the workshop a short period in which it could delay its start without losing the discount. That offered a different benefit, provided the glaze schedule and the delivery deadline still allowed enough room. Neither proposal made the other redundant. One made performance easier to evaluate, while the other changed the choice available before a decision became irreversible.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"c1-02-q31p5\">When the final report appeared, the workshop still featured on its first page. The accompanying table now distinguished money saved, changes to working hours and the best available estimate of the electricity sources actually used. The numbers refused to tell a single uncomplicated story. For the owner's sister, that was an advantage. A bakery reading the report could ask whether its dough could wait, whether its staff could change shifts and whether the published prices were a reliable guide to the environmental outcome it cared about. To reproduce the tile works' result, it would first have to discover which part of that result it wished to reproduce.</mark></p>",
  "questions": [
    {
      "qNum": 31,
      "id": "c1-02-q31i0",
      "evidenceId": "c1-02-q31p1",
      "type": "Distinction",
      "stem": "Which adjustment was technically feasible at the tile works?",
      "options": [
        "Pausing the glaze halfway through",
        "Lowering every firing temperature",
        "Changing when a batch began",
        "Switching power sources inside the oven"
      ],
      "answer": 2,
      "explainVi": "Mẻ cần chu trình liên tục nhưng có thể dời thời điểm bắt đầu."
    },
    {
      "qNum": 32,
      "id": "c1-02-q31i1",
      "evidenceId": "c1-02-q31p1",
      "type": "Inference",
      "stem": "What does the reference to unlocking the door qualify?",
      "options": [
        "The idea that flexibility is a feature of machinery alone",
        "The claim that wind generation is regional",
        "The need for a complete temperature sequence",
        "The assumption that keys should be shared"
      ],
      "answer": 0,
      "explainVi": "Lịch lao động cũng quyết định khả năng linh hoạt."
    },
    {
      "qNum": 33,
      "id": "c1-02-q31i2",
      "evidenceId": "c1-02-q31p2",
      "type": "Purpose",
      "stem": "Why insist that the owner's hours appear in the report?",
      "options": [
        "To value each hour at the price of electricity",
        "To prove the workshop made an overall loss",
        "To charge the network for every shift",
        "To expose an input absent from the financial saving"
      ],
      "answer": 3,
      "explainVi": "Thời gian chờ của chủ không vào sổ dù tiết kiệm tiền điện được ghi."
    },
    {
      "qNum": 34,
      "id": "c1-02-q31i3",
      "evidenceId": "c1-02-q31p2",
      "type": "Qualification",
      "stem": "Which claim does the sister specifically avoid?",
      "options": [
        "That another employer may have different costs",
        "That the extra time precisely cancels the bill reduction",
        "That the ledger leaves something out",
        "That the owner arrived before dawn"
      ],
      "answer": 1,
      "explainVi": "Bà không khẳng định thời gian có giá trị đúng bằng khoản tiết kiệm."
    },
    {
      "qNum": 35,
      "id": "c1-02-q31i4",
      "evidenceId": "c1-02-q31p3",
      "type": "Reasoning",
      "stem": "What does the late wind illustrate?",
      "options": [
        "Following a forecast signal can diverge from using actual wind generation",
        "The owner disregarded the announced price",
        "Lower prices necessarily predict calm weather",
        "All early batches use the same energy mix"
      ],
      "answer": 0,
      "explainVi": "Giá định trước dựa dự báo, còn gió thực đến muộn."
    },
    {
      "qNum": 36,
      "id": "c1-02-q31i5",
      "evidenceId": "c1-02-q31p3",
      "type": "Perspective",
      "stem": "Why would blaming the owner be unfair?",
      "options": [
        "He chose the forecast model himself",
        "He could postpone tiles after firing began",
        "He had to schedule staff before actual conditions were known",
        "The trial guaranteed wind at every hour"
      ],
      "answer": 2,
      "explainVi": "Lập lịch khi chưa biết thời tiết thực của hôm sau."
    },
    {
      "qNum": 37,
      "id": "c1-02-q31i6",
      "evidenceId": "c1-02-q31p4",
      "type": "Contrast",
      "stem": "What could the retrospective record achieve?",
      "options": [
        "A later start for yesterday's batch",
        "An automatic extension to the deadline",
        "A replacement for production planning",
        "Better assessment of what happened"
      ],
      "answer": 3,
      "explainVi": "Bản ghi sau ngày giúp đánh giá chứ không đảo ngược mẻ đã nung."
    },
    {
      "qNum": 38,
      "id": "c1-02-q31i7",
      "evidenceId": "c1-02-q31p4",
      "type": "Condition",
      "stem": "What limits the usefulness of a delay window?",
      "options": [
        "The remaining time before technical and delivery constraints bind",
        "The owner's ability to change past forecasts",
        "The need for all winds to arrive late",
        "The absence of any price differences"
      ],
      "answer": 0,
      "explainVi": "Dời được nếu lịch men và hạn giao còn khoảng trống."
    },
    {
      "qNum": 39,
      "id": "c1-02-q31i8",
      "evidenceId": "c1-02-q31p5",
      "type": "Function",
      "stem": "Why introduce a bakery in the last paragraph?",
      "options": [
        "To name the next guaranteed beneficiary",
        "To compare the price of tiles with bread",
        "To test how transferable the workshop's example is",
        "To establish that dough is easier to store"
      ],
      "answer": 2,
      "explainVi": "Xưởng bánh phải xem điều kiện và mục tiêu riêng trước khi áp dụng."
    },
    {
      "qNum": 40,
      "id": "c1-02-q31i9",
      "evidenceId": "c1-02-q31p5",
      "type": "Main idea",
      "stem": "What makes replication a more precise question in the final report?",
      "options": [
        "Treating a cheaper bill as the sole measure",
        "Publishing only the most favourable day",
        "Giving every business the same rota",
        "Separating financial, labour and environmental outcomes"
      ],
      "answer": 3,
      "explainVi": "Tách ba loại kết quả giúp nơi khác xác định chính xác điều muốn lặp lại."
    }
  ]
});
}

{
  const exam = window.VSTEP_EXAMS_C1.find(e => e.id === "c1-02");
  const additions = [
  {
    "part": 0,
    "id": "c1-02-ext-l0",
    "title": "Flood map legend",
    "lines": [
      {
        "speaker": "Planner",
        "en": "The shaded strip is where we lack reliable elevation readings. It is tempting to read a narrow strip as a narrow flood risk, but the shading indicates the reach of our uncertainty. The risk boundary will be drawn after the survey.",
        "vi": "Dải tô màu là nơi thiếu số liệu cao độ đáng tin. Dải hẹp dễ bị tưởng là nguy cơ ngập hẹp, nhưng màu chỉ phạm vi chưa chắc chắn. Ranh giới rủi ro sẽ vẽ sau khảo sát."
      }
    ],
    "questions": [
      {
        "qNum": 13,
        "stem": "What does the strip delimit?",
        "options": [
          "Land confirmed safe from flooding",
          "The maximum predicted flood",
          "The boundary of a completed survey",
          "An area with insufficient measurement"
        ],
        "answer": 3,
        "explainVi": "Màu thể hiện thiếu số liệu chứ chưa khoanh vùng ngập."
      }
    ]
  },
  {
    "part": 0,
    "id": "c1-02-ext-l1",
    "title": "Reusable crate deposit",
    "lines": [
      {
        "speaker": "Clerk",
        "en": "A deposit is refunded for a crate we can accept back into circulation. A scratched surface is immaterial; a cracked corner isn't. Please show the corner at collection rather than polishing away evidence of perfectly ordinary use.",
        "vi": "Hoàn cọc khi thùng đủ điều kiện quay vòng. Trầy mặt không sao, góc nứt thì khác. Khi thu hãy cho xem góc thay vì đánh bóng vết dùng bình thường."
      }
    ],
    "questions": [
      {
        "qNum": 14,
        "stem": "What matters most when assessing the crate?",
        "options": [
          "Structural fitness for another trip",
          "A surface free of visible wear",
          "Proof of a recent cleaning",
          "Matching every scratch to a user"
        ],
        "answer": 0,
        "explainVi": "Góc nứt ảnh hưởng tái sử dụng, vết xước bề mặt thì không."
      }
    ]
  },
  {
    "part": 0,
    "id": "c1-02-ext-l2",
    "title": "Community meter",
    "lines": [
      {
        "speaker": "Coordinator",
        "en": "Our display compares this hall with itself last winter. It doesn't compare households with one another. If your flat seems absent from the league table, that's because there is no league table, not because your meter has failed.",
        "vi": "Bảng so hội trường này với chính nó mùa đông trước. Không xếp hạng hộ dân. Nếu không thấy căn hộ mình thì do không có bảng xếp hạng, không phải hỏng đồng hồ."
      }
    ],
    "questions": [
      {
        "qNum": 15,
        "stem": "Which comparison is supported by the display?",
        "options": [
          "One household against its neighbour",
          "A flat meter against the hall meter",
          "The hall's use across two winters",
          "Different halls during the same week"
        ],
        "answer": 2,
        "explainVi": "Bảng theo dõi một hội trường qua thời gian."
      }
    ]
  },
  {
    "part": 0,
    "id": "c1-02-ext-l3",
    "title": "Consultation deadline",
    "lines": [
      {
        "speaker": "Secretary",
        "en": "Comments received after Friday cannot alter the draft being printed on Monday. They will, however, accompany it to the committee. Missing the print deadline therefore changes where your comment appears, not whether members can read it.",
        "vi": "Ý kiến sau thứ Sáu không sửa được bản in thứ Hai nhưng sẽ đi kèm khi gửi ủy ban. Lỡ hạn in chỉ đổi nơi xuất hiện chứ thành viên vẫn đọc được."
      }
    ],
    "questions": [
      {
        "qNum": 16,
        "stem": "How will a late comment be treated?",
        "options": [
          "It will postpone printing automatically",
          "It will be withheld from committee members",
          "It will replace an earlier comment",
          "It will accompany the unchanged printed draft"
        ],
        "answer": 3,
        "explainVi": "Ý kiến muộn đính kèm thay vì sửa nội dung bản in."
      }
    ]
  },
  {
    "part": 0,
    "id": "c1-02-ext-l4",
    "title": "Seed exchange",
    "lines": [
      {
        "speaker": "Gardener",
        "en": "Today's labels give the garden where the seeds were collected, not necessarily where the variety originated. If you're tracing its history, treat the label as the last address we can document, rather than a birth certificate.",
        "vi": "Nhãn hôm nay ghi vườn thu hạt, chưa chắc là nơi giống cây bắt nguồn. Khi tìm lịch sử hãy xem đó là địa chỉ gần nhất có tư liệu, không phải giấy khai sinh."
      }
    ],
    "questions": [
      {
        "qNum": 17,
        "stem": "Which claim would the seed label justify?",
        "options": [
          "The region where the variety first developed",
          "The immediate documented source of the seed",
          "The age of the original plant population",
          "An unbroken history of every transfer"
        ],
        "answer": 1,
        "explainVi": "Nhãn chỉ xác nhận nơi thu hạt có chứng cứ."
      }
    ]
  },
  {
    "part": 1,
    "id": "c1-02-ext-l5",
    "title": "The replacement bottle",
    "lines": [
      {
        "speaker": "Kim",
        "en": "Our refill station sold twice as many bottles this year. I'd like the report to say we've displaced twice as many disposable ones.",
        "vi": "Trạm nạp bán gấp đôi số chai năm nay. Mình muốn báo cáo nói đã thay thế gấp đôi chai một lần."
      },
      {
        "speaker": "Lou",
        "en": "Do we know what buyers did before? I bought one of yours when the cap on my old refillable bottle broke. I wasn't using disposables.",
        "vi": "Ta biết trước đó khách dùng gì không? Mình mua chai của bạn vì nắp chai dùng lại cũ hỏng chứ không dùng chai một lần."
      },
      {
        "speaker": "Kim",
        "en": "We could ask whether they intend to refill it.",
        "vi": "Có thể hỏi họ định nạp lại không."
      },
      {
        "speaker": "Lou",
        "en": "Intention helps us design the service. It doesn't tell us what actually gets replaced. Ask a sample to keep a brief diary, including days they forget their bottle. And offer spare caps; my case suggests a sale we might reasonably prefer to lose.",
        "vi": "Ý định giúp thiết kế dịch vụ nhưng chưa cho biết thứ thực sự bị thay. Hãy mời một mẫu ghi nhật ký ngắn cả ngày quên chai. Bán nắp rời nữa; trường hợp mình cho thấy đôi khi nên mất một đơn chai."
      },
      {
        "speaker": "Kim",
        "en": "So a fall in bottle sales could mean the scheme was working better, provided people kept using the old ones. I'll keep sales in the report but change what we claim they show.",
        "vi": "Vậy doanh số chai giảm có thể là chương trình tốt hơn nếu người ta dùng tiếp chai cũ. Mình giữ số bán nhưng sửa kết luận."
      }
    ],
    "questions": [
      {
        "qNum": 18,
        "stem": "Which assumption underlies Kim's initial claim?",
        "options": [
          "All caps fit all bottles",
          "The diary sample is representative",
          "Each sale substitutes for disposable use",
          "Users never forget to refill"
        ],
        "answer": 2,
        "explainVi": "Đồng nhất bán chai mới với thay được chai một lần."
      },
      {
        "qNum": 19,
        "stem": "Why does Lou mention a broken cap?",
        "options": [
          "To illustrate replacement within the reusable category",
          "To criticise the price of drinking water",
          "To prove the new bottles are faulty",
          "To explain missing diary entries"
        ],
        "answer": 0,
        "explainVi": "Lou đổi một chai dùng lại bằng chai dùng lại khác."
      },
      {
        "qNum": 20,
        "stem": "Why record days without the bottle?",
        "options": [
          "They prove the station is closed",
          "They identify defective caps",
          "They measure the shop's profit",
          "They affect actual substitution despite good intentions"
        ],
        "answer": 3,
        "explainVi": "Ngày quên chai cũng quyết định có thật sự thay đồ dùng một lần không."
      },
      {
        "qNum": 21,
        "stem": "Under what condition could lower sales be encouraging?",
        "options": [
          "Customers stop drinking at the station",
          "Every buyer reports positive intentions",
          "Existing bottles remain in use for longer",
          "Replacement caps cost more than bottles"
        ],
        "answer": 2,
        "explainVi": "Nếu nắp rời giúp tiếp tục dùng chai cũ, ít bán chai mới là dấu hiệu tốt."
      }
    ]
  },
  {
    "part": 1,
    "id": "c1-02-ext-l6",
    "title": "Meeting upstream",
    "lines": [
      {
        "speaker": "Ivo",
        "en": "All three villages attended the reservoir consultation. We can say the whole valley was represented.",
        "vi": "Cả ba làng đều dự họp hồ chứa. Ta có thể nói toàn thung lũng đã có đại diện."
      },
      {
        "speaker": "Lea",
        "en": "Geographically, perhaps. The names on the sheet are mostly landowners. People who rent plots may have different worries, especially if compensation goes to the owner.",
        "vi": "Về địa lý có thể đúng. Danh sách chủ yếu là chủ đất. Người thuê ruộng có lo ngại khác, nhất là nếu đền bù trả cho chủ."
      },
      {
        "speaker": "Ivo",
        "en": "The invitation was open to anyone. We sent it through each village office.",
        "vi": "Thư mời mở cho tất cả và gửi qua văn phòng từng làng."
      },
      {
        "speaker": "Lea",
        "en": "I wouldn't describe that as exclusion by design. But the meeting was at noon on a working day. We should distinguish the invitation from the opportunity to take it up.",
        "vi": "Mình không gọi đó là cố tình loại trừ. Nhưng họp giữa trưa ngày làm việc. Cần phân biệt được mời và có cơ hội thực sự đi dự."
      },
      {
        "speaker": "Ivo",
        "en": "Would an evening session settle it?",
        "vi": "Họp tối sẽ giải quyết được không?"
      },
      {
        "speaker": "Lea",
        "en": "It would remove one obstacle. I'd also ask tenants where they get local news. A second invitation travelling along the same route might reach the same people twice.",
        "vi": "Giảm được một rào cản. Nên hỏi người thuê nhận tin địa phương từ đâu. Gửi lần hai qua kênh cũ có thể chỉ tới cùng một nhóm hai lần."
      }
    ],
    "questions": [
      {
        "qNum": 22,
        "stem": "What does Lea concede about representation?",
        "options": [
          "Every village had a presence",
          "Every livelihood had equal influence",
          "All tenants knew the compensation rules",
          "Attendance reflected village populations"
        ],
        "answer": 0,
        "explainVi": "Lea chấp nhận đủ địa bàn nhưng chưa chắc đủ nhóm lợi ích."
      },
      {
        "qNum": 23,
        "stem": "Why might tenants view the reservoir differently?",
        "options": [
          "They are legally barred from meetings",
          "Compensation may reach owners instead",
          "They operate all village offices",
          "They necessarily live outside the valley"
        ],
        "answer": 1,
        "explainVi": "Người thuê chịu tác động nhưng tiền đền bù có thể đến chủ đất."
      },
      {
        "qNum": 24,
        "stem": "How does Lea qualify her criticism of the invitation?",
        "options": [
          "The invitation explicitly excluded tenants",
          "Noon was convenient for all workers",
          "A village office cannot send messages",
          "Unequal access need not have been intentional"
        ],
        "answer": 3,
        "explainVi": "Cô không quy động cơ cố ý mà phân biệt quyền dự với cơ hội dự."
      },
      {
        "qNum": 25,
        "stem": "What extra step would complement an evening session?",
        "options": [
          "Identify channels tenants actually use",
          "Send the unchanged notice twice at noon",
          "Count only people owning several plots",
          "Cancel compensation discussions"
        ],
        "answer": 0,
        "explainVi": "Đổi giờ chưa đủ nếu vẫn gửi kênh không tới người thuê."
      }
    ]
  },
  {
    "part": 2,
    "id": "c1-02-ext-l7",
    "title": "What happened to the scrap?",
    "lines": [
      {
        "speaker": "Auditor",
        "en": "A workshop claimed to have eliminated waste because every sack of offcuts left its gate with a buyer. When I asked where the sacks went, the owner showed me invoices. Those were good evidence that the material had changed hands. They were rather less informative about its next use. One buyer separated long pieces for a school workshop. Another accepted mixed sacks because a few useful pieces covered his costs; he disposed of the rest. From the seller's viewpoint the transactions looked identical. We asked both buyers for information, without insisting on a piece-by-piece record that would cost more than the scraps were worth. For a fortnight they weighed the fractions they used and discarded. We reported the findings as a sample, since a different order next month could produce different shapes. A manager asked whether the school deserved full credit even if pupils eventually threw their projects away. That depends on the question. If we ask whether the scraps provided another useful service, the answer may be yes. If we ask whether the material stayed in use indefinitely, a school project proves no such thing. Calling both questions recycling saves a word and loses a distinction.",
        "vi": "Một xưởng tuyên bố hết rác vì mọi bao mảnh thừa rời xưởng đều có người mua. Hóa đơn chứng minh đổi chủ nhưng ít nói về sử dụng sau đó. Một người lấy miếng dài cho xưởng trường; người khác nhận bao lẫn vì vài miếng bán được đủ bù phí rồi bỏ phần còn lại. Với người bán hai giao dịch giống hệt. Chúng tôi hỏi cả hai mà không đòi theo dấu từng miếng đắt hơn giá phế liệu. Trong hai tuần họ cân phần dùng và bỏ. Chúng tôi ghi kết quả là mẫu vì đơn tháng sau có thể tạo hình khác. Có người hỏi trường có đáng ghi công nếu học sinh cuối cùng bỏ sản phẩm không. Tùy câu hỏi: mảnh thừa có thể đã phục vụ thêm lần nữa nhưng dự án trường không chứng minh sử dụng vô hạn. Gọi cả hai là tái chế thì ngắn mà mất phân biệt."
      }
    ],
    "questions": [
      {
        "qNum": 26,
        "stem": "What did the invoices establish most securely?",
        "options": [
          "The buyer's eventual disposal cost",
          "The proportion reused in schools",
          "Transfer to another holder",
          "Elimination of the underlying waste"
        ],
        "answer": 2,
        "explainVi": "Hóa đơn xác nhận đổi chủ, không xác nhận số phận vật liệu."
      },
      {
        "qNum": 27,
        "stem": "Why did one buyer accept mixed sacks?",
        "options": [
          "Schools demanded every shape in equal amounts",
          "The auditor required him to accept all material",
          "He had a use for every fragment",
          "Valuable pieces could offset the cost of accepting the rest"
        ],
        "answer": 3,
        "explainVi": "Vài miếng hữu dụng đủ bù chi phí nên vẫn nhận dù bỏ phần còn lại."
      },
      {
        "qNum": 28,
        "stem": "Why avoid tracking each separate piece?",
        "options": [
          "The buyers refused all weighing",
          "The information cost would be disproportionate",
          "Every sack had identical contents",
          "The workshop had already closed"
        ],
        "answer": 1,
        "explainVi": "Chi phí theo dõi có thể vượt giá trị mảnh vụn."
      },
      {
        "qNum": 29,
        "stem": "Why label the fortnight's result a sample?",
        "options": [
          "Future production may change the composition",
          "The scales were known to be inaccurate",
          "Only the seller supplied invoices",
          "The school had not paid its bill"
        ],
        "answer": 0,
        "explainVi": "Đơn khác tạo hình mảnh thừa khác nên kết quả không mặc nhiên đại diện mãi."
      },
      {
        "qNum": 30,
        "stem": "Which judgement does the school example support?",
        "options": [
          "A temporary use has no value",
          "Any sale ensures permanent material recovery",
          "Temporary additional usefulness and indefinite retention are different claims",
          "Schools must store every pupil project"
        ],
        "answer": 2,
        "explainVi": "Thêm một công dụng có thật nhưng không chứng minh vật liệu được giữ mãi."
      }
    ]
  },
  {
    "part": 2,
    "id": "c1-02-ext-l8",
    "title": "The unlit street",
    "lines": [
      {
        "speaker": "Analyst",
        "en": "A town replaced its street lamps and predicted lower electricity use by multiplying the old hours of operation by the new power rating. That is a perfectly respectable calculation if the hours remain constant. They did not. The council extended lighting into a previously unlit lane beside a late bus stop. Total use fell less than predicted. Some commentators called the project a failure; others pointed to passengers who no longer walked in darkness. Both sides were answering questions the original calculation had silently treated as one. To compare the hardware, we can calculate what the old lamps would have consumed while providing the new schedule. To describe the bill, we must use what the town actually bought. And to judge the decision about the lane, we need evidence about who used it and what difference lighting made to them. A councillor wanted to subtract an estimated social benefit from the electricity figure. I asked what unit the result would be in. That wasn't a joke. Putting two benefits in different columns doesn't mean refusing to choose between them. It means showing the council exactly where its political judgement enters, rather than hiding that judgement inside what looks like a meter reading.",
        "vi": "Thị trấn thay đèn đường và dự báo điện dùng bằng số giờ cũ nhân công suất mới. Phép tính hợp lý nếu giờ giữ nguyên, nhưng hội đồng chiếu sáng thêm ngõ trước kia tối cạnh bến xe muộn. Tổng dùng giảm ít hơn dự báo. Có người gọi thất bại; người khác nói khách nay không đi trong tối. Hai bên đang trả lời các câu hỏi khác nhau. So phần cứng phải tính đèn cũ sẽ dùng bao nhiêu theo lịch mới. Mô tả hóa đơn cần điện thực mua. Đánh giá chiếu ngõ cần chứng cứ ai dùng và được lợi gì. Một nghị viên muốn lấy lợi ích xã hội ước tính trừ vào lượng điện. Tôi hỏi kết quả có đơn vị gì. Tách hai cột không có nghĩa từ chối lựa chọn mà làm rõ nơi phán đoán chính sách tham gia, không giấu nó trong thứ trông như số đọc công tơ."
      }
    ],
    "questions": [
      {
        "qNum": 31,
        "stem": "What assumption made the initial prediction conditional?",
        "options": [
          "All lanes already had identical lamps",
          "The late bus would cease operating",
          "Electricity prices would always fall",
          "The service schedule would remain unchanged"
        ],
        "answer": 3,
        "explainVi": "Dự báo dùng số giờ cũ nên phụ thuộc giả định giờ không đổi."
      },
      {
        "qNum": 32,
        "stem": "What explains the smaller-than-expected reduction?",
        "options": [
          "Lighting service was extended",
          "The new lamps drew more power than rated",
          "Passengers requested darker lanes",
          "The meter excluded the bus stop"
        ],
        "answer": 0,
        "explainVi": "Ngõ trước đây tối nay được chiếu nên phạm vi dịch vụ tăng."
      },
      {
        "qNum": 33,
        "stem": "Which comparison isolates the hardware change?",
        "options": [
          "Two actual bills with different service levels alone",
          "Passenger counts before and after sunset",
          "Old and new equipment under the new service schedule",
          "The original prediction and the social benefit in one unit"
        ],
        "answer": 2,
        "explainVi": "Giữ lịch chiếu như nhau rồi so đèn cũ và mới."
      },
      {
        "qNum": 34,
        "stem": "Why ask about units when social benefit is subtracted?",
        "options": [
          "To deny that passengers gained anything",
          "To request a larger electricity meter",
          "To calculate the price of a bus ticket",
          "To expose a judgement disguised as a physical measurement"
        ],
        "answer": 3,
        "explainVi": "Lợi ích xã hội không tự mang đơn vị điện; gộp cần quyết định giá trị."
      },
      {
        "qNum": 35,
        "stem": "What does the analyst expect from separate columns?",
        "options": [
          "A transparent basis for a policy choice",
          "An automatic ranking free of judgement",
          "A ban on expanding lighting services",
          "A report concerned only with the electricity bill"
        ],
        "answer": 0,
        "explainVi": "Tách chỉ số làm rõ lúc hội đồng phải lựa chọn chính sách."
      }
    ]
  }
];
  for (const {part,...rec} of additions) exam.listening[part].recordings.push(rec);
  exam.listening.forEach((p,i)=>{p.partLabel=["Part 1 • Thông báo","Part 2 • Hội thoại","Part 3 • Bài nói"][i];});
}

{
  const exam = window.VSTEP_EXAMS_C1.find(e => e.id === "c1-03");
  exam.reading = [exam.reading].flat().concat({
  "title": "The appointment that never appeared",
  "topicVi": "Tiếp cận dịch vụ khi dân số già đi",
  "wordCount": 514,
  "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"c1-03-q11p1\">A clinic in the fictional town of Beechgate shortened its waiting list by replacing its morning telephone queue with an online appointment form. Before the change, callers regularly waited twenty minutes merely to speak to the receptionist. Afterwards, the form produced an immediate confirmation and the list of requests awaiting attention grew shorter. A newspaper reported that the clinic had finally caught up with local demand. The receptionist was less certain. Several older patients whose voices she had previously recognised every Monday no longer appeared on the list. It was possible that their need had diminished. It was also possible that the new arrangement had removed the occasion on which anyone would have noticed it.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"c1-03-q11p2\">To investigate, a volunteer visited the neighbourhood lunch club with a tablet. Most members could complete the form after a demonstration. The volunteer returned delighted, convinced that a short course would solve the remaining problem. One member, Mrs Bell, pointed out that the tablet belonged to the club, the demonstration had taken place in a warm room with a reliable connection, and the volunteer had read aloud a sentence printed in small grey letters. None of those conditions would necessarily be present when she needed an appointment at home. Her successful performance established that the form was usable under certain circumstances; it did not establish that those circumstances travelled home with her.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"c1-03-q11p3\">The clinic offered to telephone anyone who requested a call through the form. This reassured several patients who disliked describing a complicated problem in writing. It did less for those unable to reach the form at all. A patient's daughter proposed taking requests at the lunch club, where she already helped with deliveries. Other members objected that asking for help in a familiar room might reveal a private concern to neighbours. A place could be socially welcoming and still be a poor place to ask a confidential question. The daughter therefore offered to distribute cards giving a separate number, rather than collect the requests herself.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"c1-03-q11p4\">For a month the receptionist recorded both the route by which a request arrived and whether a patient had tried a different route first. A surprising number of apparently successful online requests had been submitted by relatives after an unsuccessful telephone call. Counting only the final route made the form appear to have replaced the telephone entirely. Counting the full sequence showed a service assembled by several people, some of whose effort never appeared in the clinic's accounts. The receptionist did not suggest assigning a cash value to every minute a daughter spent helping. She wanted the clinic to recognise what would disappear for a patient who had nobody available to ask.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"c1-03-q11p5\">When the waiting list next grew, the newspaper treated the rise as a return to failure. The receptionist asked for one more figure before agreeing: how many requests now came from people absent during the first month of the new system? A longer list could indeed mean slower work. It could also mean that the clinic was once again hearing from people whose silence it had prematurely counted as satisfaction.</mark></p>",
  "questions": [
    {
      "qNum": 11,
      "id": "c1-03-q11i0",
      "evidenceId": "c1-03-q11p1",
      "type": "Inference",
      "stem": "What uncertainty does the receptionist identify in the shorter list?",
      "options": [
        "Regular patients necessarily recovered faster",
        "Telephone staff had deleted confirmed forms",
        "Need and visibility may have changed differently",
        "The clinic had counted every resident twice"
      ],
      "answer": 2,
      "explainVi": "Không có tên có thể do giảm nhu cầu hoặc mất cơ hội bày tỏ nhu cầu."
    },
    {
      "qNum": 12,
      "id": "c1-03-q11i1",
      "evidenceId": "c1-03-q11p1",
      "type": "Reference",
      "stem": "What had previously made the absent patients noticeable?",
      "options": [
        "A recurring interaction with a familiar staff member",
        "A newspaper survey of waiting times",
        "A volunteer checking their tablet",
        "An automatic weekly reminder"
      ],
      "answer": 0,
      "explainVi": "Lễ tân nhận ra tiếng những người gọi hằng thứ Hai."
    },
    {
      "qNum": 13,
      "id": "c1-03-q11i2",
      "evidenceId": "c1-03-q11p2",
      "type": "Evaluation",
      "stem": "What did the tablet demonstration actually establish?",
      "options": [
        "A course had removed every access barrier",
        "Participants could repeat it unaided at home",
        "The print was readable without assistance",
        "Participants could complete the task with support in that setting"
      ],
      "answer": 3,
      "explainVi": "Kết quả chỉ đúng dưới điều kiện cụ thể ở câu lạc bộ."
    },
    {
      "qNum": 14,
      "id": "c1-03-q11i3",
      "evidenceId": "c1-03-q11p2",
      "type": "Purpose",
      "stem": "Why mention the volunteer reading grey letters aloud?",
      "options": [
        "To prove that every member had impaired vision",
        "To expose assistance hidden within an apparent success",
        "To show why the form should contain more text",
        "To criticise the volunteer for giving incorrect information"
      ],
      "answer": 1,
      "explainVi": "Đọc hộ là hỗ trợ khiến kết quả không đại diện lúc làm một mình."
    },
    {
      "qNum": 15,
      "id": "c1-03-q11i4",
      "evidenceId": "c1-03-q11p3",
      "type": "Limitation",
      "stem": "Which difficulty would a callback requested online leave unresolved?",
      "options": [
        "Inability to initiate the digital request",
        "Reluctance to describe a complex issue in writing",
        "Preference for a spoken explanation after contact",
        "Uncertainty about how to phrase a long answer"
      ],
      "answer": 0,
      "explainVi": "Muốn được gọi lại vẫn phải vào được biểu mẫu."
    },
    {
      "qNum": 16,
      "id": "c1-03-q11i5",
      "evidenceId": "c1-03-q11p3",
      "type": "Reasoning",
      "stem": "Why did the daughter agree to distribute cards?",
      "options": [
        "They removed the need for a receptionist",
        "They authorised her to decide which cases were urgent",
        "They allowed private contact without public disclosure at the club",
        "They required everyone to attend the club"
      ],
      "answer": 2,
      "explainVi": "Phát số riêng tránh phải công khai nhu cầu với hàng xóm."
    },
    {
      "qNum": 17,
      "id": "c1-03-q11i6",
      "evidenceId": "c1-03-q11p4",
      "type": "Method",
      "stem": "Why record an earlier route as well as the successful one?",
      "options": [
        "To bill each relative separately",
        "To prevent people from using more than one route",
        "To classify all online bookings as telephone requests",
        "To reveal work and obstacles hidden by the final channel"
      ],
      "answer": 3,
      "explainVi": "Luồng trước đó cho thấy cuộc gọi thất bại và người thân đã hỗ trợ."
    },
    {
      "qNum": 18,
      "id": "c1-03-q11i7",
      "evidenceId": "c1-03-q11p4",
      "type": "Implication",
      "stem": "Whose situation is particularly poorly represented by the final-route count?",
      "options": [
        "A person who lacks an available helper",
        "A relative who prefers filling forms",
        "A receptionist familiar with callers",
        "A volunteer who owns a tablet"
      ],
      "answer": 0,
      "explainVi": "Không có người giúp thì chuỗi tạo ra lượt đặt thành công có thể biến mất."
    },
    {
      "qNum": 19,
      "id": "c1-03-q11i8",
      "evidenceId": "c1-03-q11p5",
      "type": "Evidence",
      "stem": "What would help distinguish restored access from slower work?",
      "options": [
        "The total number of cards printed",
        "The length of the newspaper article",
        "The return of requesters previously missing from the records",
        "The number of new tablet models available"
      ],
      "answer": 2,
      "explainVi": "Người từng vắng quay lại là dấu hiệu tiếp cận được phục hồi."
    },
    {
      "qNum": 20,
      "id": "c1-03-q11i9",
      "evidenceId": "c1-03-q11p5",
      "type": "Main idea",
      "stem": "Which interpretation runs through the account?",
      "options": [
        "A smaller queue reliably indicates better population health",
        "Family help is always preferable to professional contact",
        "All waiting times should be replaced by satisfaction scores",
        "Administrative totals reflect how needs reach the service"
      ],
      "answer": 3,
      "explainVi": "Số liệu thay đổi theo cách hệ thống ghi nhận nhu cầu, không chỉ theo nhu cầu thực."
    }
  ]
});
}

{
  const exam = window.VSTEP_EXAMS_C1.find(e => e.id === "c1-03");
  exam.reading = [exam.reading].flat().concat({
  "title": "Where the orchestra keeps its memory",
  "topicVi": "Ký ức tập thể và việc chuyển giao vai trò",
  "wordCount": 525,
  "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"c1-03-q21p1\">When the conductor of the Harrow Lane orchestra retired, the committee offered him a comfortable seat in the audience for life. He accepted with gratitude but asked whether anyone had collected the small pencil marks on his old scores. The printed music was already in the orchestra's cupboards. The marks were something else: a reminder to wait for a door at the back of the hall to close, a circle beside an entry that the players tended to rush, and a tiny drawing of spectacles before a passage in which everyone needed to look up. No publisher could have printed those marks in advance. They belonged to the relationship between these particular players and this particular room.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"c1-03-q21p2\">The committee proposed scanning every marked page and placing the images in a shared folder. The new conductor welcomed the gift until she tried to use it. Some circles meant that an entry had once caused trouble; others indicated a passage that the old conductor particularly enjoyed. A mark that had reminded its maker of an entire rehearsal could tell a stranger almost nothing. Worse, a warning that had been useful five years earlier might encourage the new conductor to correct a fault the players had long since overcome. An archive could preserve the physical mark without preserving the occasion on which using it made sense.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"c1-03-q21p3\">A violinist suggested inviting the retired conductor to a rehearsal and asking him to stop the orchestra whenever a mark became relevant. He declined. The new conductor needed the players' attention, and two people competing to interpret every phrase would make her position impossible. Instead he offered to sit beside a student during rehearsals and write down one question per movement. After the players had gone, the student and the new conductor could choose which question, if any, deserved discussion. His experience would remain available without becoming an instruction that the group was obliged to follow.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"c1-03-q21p4\">At first the student selected only questions about difficult music. After several weeks she chose one about the silence before a concert began. The retired conductor had noticed that the front desk now waited for the audience to settle before tuning, whereas the old group had used tuning itself as a signal for the audience to settle. Neither convention was inherently superior. The trouble came when half the orchestra acted on one and half on the other. Remembering how things used to be helped the players identify a disagreement in the present, but it did not decide which convention they ought to adopt.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"c1-03-q21p5\">The committee eventually put fewer scans online than it had intended. Each selected image came with a short account of when the mark had been useful and an invitation to add a later account when circumstances changed. Several marks vanished from the performing copies altogether. The retired conductor regarded their disappearance as a compliment. His purpose had never been to make his handwriting permanent. It had been to help a group notice something at the right moment. If the players could now do that in another way, they had kept more of his work than an untouched shelf of scores would have preserved.</mark></p>",
  "questions": [
    {
      "qNum": 21,
      "id": "c1-03-q21i0",
      "evidenceId": "c1-03-q21p1",
      "type": "Inference",
      "stem": "What makes the pencil marks different from published notation?",
      "options": [
        "They corrected errors in every printed edition",
        "They replaced the notes played by the orchestra",
        "Their meaning arose from local experience",
        "They identified the owners of the instruments"
      ],
      "answer": 2,
      "explainVi": "Ghi chú gắn với nhóm người và căn phòng cụ thể."
    },
    {
      "qNum": 22,
      "id": "c1-03-q21i1",
      "evidenceId": "c1-03-q21p1",
      "type": "Detail",
      "stem": "What did the spectacles drawing prompt players to do?",
      "options": [
        "Attend visually to the conductor",
        "Read the smaller printed notes",
        "Wait for a door to close",
        "Play more slowly throughout"
      ],
      "answer": 0,
      "explainVi": "Hình kính đánh dấu chỗ mọi người phải nhìn lên."
    },
    {
      "qNum": 23,
      "id": "c1-03-q21i2",
      "evidenceId": "c1-03-q21p2",
      "type": "Reasoning",
      "stem": "Why could an old warning actively mislead?",
      "options": [
        "The new conductor could not read music",
        "The scans changed the order of movements",
        "The players had never seen the scores",
        "A difficulty may have ceased to exist"
      ],
      "answer": 3,
      "explainVi": "Sửa lỗi cũ đã hết sẽ hướng sự chú ý sai chỗ."
    },
    {
      "qNum": 24,
      "id": "c1-03-q21i3",
      "evidenceId": "c1-03-q21p2",
      "type": "Reference",
      "stem": "What is lost when only the physical mark survives?",
      "options": [
        "The colour of the printed page",
        "The circumstances that made it useful",
        "The identity of the publisher",
        "The order of the orchestra's concerts"
      ],
      "answer": 1,
      "explainVi": "Bản scan không giữ bối cảnh khiến ghi chú có ý nghĩa."
    },
    {
      "qNum": 25,
      "id": "c1-03-q21i4",
      "evidenceId": "c1-03-q21p3",
      "type": "Attitude",
      "stem": "Why decline to interrupt rehearsals?",
      "options": [
        "To protect the new conductor's authority",
        "To avoid having to read his old scores",
        "To prevent students attending rehearsals",
        "To preserve his remarks as private property"
      ],
      "answer": 0,
      "explainVi": "Hai người cùng điều khiển sẽ làm khó người chỉ huy mới."
    },
    {
      "qNum": 26,
      "id": "c1-03-q21i5",
      "evidenceId": "c1-03-q21p3",
      "type": "Method",
      "stem": "Who controlled whether the retired conductor's observations were pursued?",
      "options": [
        "The publishing committee alone",
        "The audience at the next concert",
        "The student and the new conductor",
        "The retired conductor acting alone"
      ],
      "answer": 2,
      "explainVi": "Họ chọn câu đáng bàn sau buổi tập, kể cả không chọn câu nào."
    },
    {
      "qNum": 27,
      "id": "c1-03-q21i6",
      "evidenceId": "c1-03-q21p4",
      "type": "Inference",
      "stem": "What actually caused difficulty before tuning?",
      "options": [
        "The old conductor insisted on absolute silence",
        "The audience refused to settle in either arrangement",
        "The new players could not tune their instruments",
        "Players expected different signals to initiate the same sequence"
      ],
      "answer": 3,
      "explainVi": "Hai quy ước đều dùng được nhưng phối hợp hỏng khi nhóm theo hai cách."
    },
    {
      "qNum": 28,
      "id": "c1-03-q21i7",
      "evidenceId": "c1-03-q21p4",
      "type": "Function",
      "stem": "What use did the earlier convention serve?",
      "options": [
        "It exposed a present coordination problem",
        "It determined the only permissible solution",
        "It showed audiences used to be quieter",
        "It proved difficult music needed less rehearsal"
      ],
      "answer": 0,
      "explainVi": "Nhớ cách cũ giúp nhận ra bất đồng chứ không quyết định phải chọn cách nào."
    },
    {
      "qNum": 29,
      "id": "c1-03-q21i8",
      "evidenceId": "c1-03-q21p5",
      "type": "Purpose",
      "stem": "Why invite later accounts beside selected scans?",
      "options": [
        "To establish whose handwriting was neatest",
        "To count how many scores were missing",
        "To let the interpretation evolve with circumstances",
        "To prohibit removal from performing copies"
      ],
      "answer": 2,
      "explainVi": "Ghi thêm khi bối cảnh đổi giúp giữ ý nghĩa sử dụng."
    },
    {
      "qNum": 30,
      "id": "c1-03-q21i9",
      "evidenceId": "c1-03-q21p5",
      "type": "Attitude",
      "stem": "Why could disappearance of a mark count as a compliment?",
      "options": [
        "Its author disliked having his work discussed",
        "It guaranteed the music would never change",
        "It made the committee's scanning cheaper",
        "Its practical function could outlive the physical reminder"
      ],
      "answer": 3,
      "explainVi": "Mục tiêu là giúp nhóm nhận biết đúng lúc; làm được bằng cách khác vẫn giữ được giá trị."
    }
  ]
});
}

{
  const exam = window.VSTEP_EXAMS_C1.find(e => e.id === "c1-03");
  exam.reading = [exam.reading].flat().concat({
  "title": "The street behind the blue line",
  "topicVi": "Khả năng định hướng và thiết kế đô thị",
  "wordCount": 523,
  "passageHtml": "<p><span class=\"para-tag\">[1]</span> <mark class=\"ev-mark\" data-ev=\"c1-03-q31p1\">In a study of everyday navigation, residents of Alder Hill were asked to trace on a tablet the route they normally took to the post office. The research team was interested in older residents who had lived in the district for decades. To its surprise, several drew untidy lines, sometimes even setting off in what appeared to be the wrong direction. They nonetheless arrived at the post office punctually for the next interview. A junior researcher suggested classifying these cases as poor performance on the tablet rather than poor knowledge of the neighbourhood. Her supervisor agreed that the distinction mattered, but wanted to know what it was about the task that had created it.</mark></p>\n<p><span class=\"para-tag\">[2]</span> <mark class=\"ev-mark\" data-ev=\"c1-03-q31p2\">They accompanied one participant, Gil, on his usual walk. He left his house by the kitchen door and followed the smell from a bakery before turning beside a wall that caught the morning sun. On the tablet his starting point had been a dot placed at the front entrance, on a different street. The system had given him a precise location, but not the location from which his journey normally began. His apparently incorrect first turn was perfectly sensible if one started from his kitchen. Changing the dot corrected that part of his drawing without teaching him anything new about the town.</mark></p>\n<p><span class=\"para-tag\">[3]</span> <mark class=\"ev-mark\" data-ev=\"c1-03-q31p3\">Another participant could describe a route accurately while walking yet found it difficult to represent as a line viewed from above. She recognised intersections as sequences of sights: a narrow opening widened, a sign disappeared behind a tree, and a church window came into view. The researchers considered photographing every intersection and presenting the images in order. This made the task easier, but the easier task asked a different question. Recognising the next scene when it was supplied by a researcher was not the same as noticing which scene mattered while walking among passing vehicles, conversations and shop displays.</mark></p>\n<p><span class=\"para-tag\">[4]</span> <mark class=\"ev-mark\" data-ev=\"c1-03-q31p4\">The town then announced that it would replace the bakery with flats. Some residents worried about losing a familiar cue. A planner suggested leaving a sign with the bakery's name on the new building. Gil appreciated the gesture but pointed out that his useful signal had been a smell arriving before he could see the building at all. The sign might preserve the street's history without preserving its function in his journey. Another resident welcomed the change because the bakery's early deliveries had often blocked a dropped kerb. The same building could be a guide to one traveller and an obstacle to another.</mark></p>\n<p><span class=\"para-tag\">[5]</span> <mark class=\"ev-mark\" data-ev=\"c1-03-q31p5\">The researchers decided to publish two kinds of account. They kept the tablet results because being able to interpret a map mattered when someone had to find an unfamiliar place. Alongside them they described how people actually used the district, including routes that became less workable after a change in the street. They resisted combining the accounts into one score. A low score would offer little guidance about whether to teach map skills, alter a starting point or reconsider a piece of urban design. Their most informative finding was sometimes the disagreement between the accounts, precisely the detail a single number would have smoothed away.</mark></p>",
  "questions": [
    {
      "qNum": 31,
      "id": "c1-03-q31i0",
      "evidenceId": "c1-03-q31p1",
      "type": "Inference",
      "stem": "What initially cast doubt on the meaning of the untidy lines?",
      "options": [
        "The tablet had displayed the post office twice",
        "Researchers had forgotten to set a deadline",
        "Participants navigated successfully to a later appointment",
        "Most residents had recently moved in"
      ],
      "answer": 2,
      "explainVi": "Họ vẽ sai lệch nhưng vẫn đến bưu điện đúng giờ."
    },
    {
      "qNum": 32,
      "id": "c1-03-q31i1",
      "evidenceId": "c1-03-q31p1",
      "type": "Purpose",
      "stem": "What did the supervisor want beyond relabelling the result?",
      "options": [
        "An explanation of which task features produced the discrepancy",
        "Proof that no participant had used a map",
        "A ranking of residents by interview speed",
        "A new post office in the same district"
      ],
      "answer": 0,
      "explainVi": "Cần biết yếu tố của bài đo tạo khác biệt, không chỉ đổi tên kết quả."
    },
    {
      "qNum": 33,
      "id": "c1-03-q31i2",
      "evidenceId": "c1-03-q31p2",
      "type": "Reasoning",
      "stem": "Why was the precise starting dot problematic?",
      "options": [
        "It lay too near the wall on his usual route",
        "It concealed the location of the bakery",
        "It moved whenever the tablet tilted",
        "It represented a different exit from the one Gil used"
      ],
      "answer": 3,
      "explainVi": "Điểm đặt ở cửa trước khác phố với cửa bếp thường đi."
    },
    {
      "qNum": 34,
      "id": "c1-03-q31i3",
      "evidenceId": "c1-03-q31p2",
      "type": "Implication",
      "stem": "What did correcting Gil's initial turn demonstrate?",
      "options": [
        "He had learned a shorter way to the shops",
        "Performance could change while knowledge stayed constant",
        "His sense of smell was becoming stronger",
        "The morning sun changed the map's orientation"
      ],
      "answer": 1,
      "explainVi": "Dời điểm đầu cải thiện hình vẽ dù ông không học thêm địa lý."
    },
    {
      "qNum": 35,
      "id": "c1-03-q31i4",
      "evidenceId": "c1-03-q31p3",
      "type": "Distinction",
      "stem": "What demand was reduced in the photograph task?",
      "options": [
        "Selecting a relevant cue amid distractions",
        "Recognising the appearance of a familiar church",
        "Remembering the sequence of images shown",
        "Identifying whether a road was narrow"
      ],
      "answer": 0,
      "explainVi": "Trình sẵn cảnh khác với tự nhận ra tín hiệu giữa nhiều tác nhân."
    },
    {
      "qNum": 36,
      "id": "c1-03-q31i5",
      "evidenceId": "c1-03-q31p3",
      "type": "Detail",
      "stem": "How did the participant primarily describe intersections?",
      "options": [
        "Through fixed numerical bearings",
        "Through the names of shop owners",
        "Through unfolding visual changes",
        "Through their distance from the post office"
      ],
      "answer": 2,
      "explainVi": "Cô nhớ chuỗi cảnh mở rộng, biển khuất và cửa sổ xuất hiện."
    },
    {
      "qNum": 37,
      "id": "c1-03-q31i6",
      "evidenceId": "c1-03-q31p4",
      "type": "Inference",
      "stem": "Why would the proposed sign be an incomplete substitute for Gil?",
      "options": [
        "He had never known the bakery's name",
        "The proposed sign faced his kitchen door",
        "It would reproduce the wrong smell",
        "The old cue reached him before the building was visible"
      ],
      "answer": 3,
      "explainVi": "Mùi đến trước khi nhìn thấy nên biển chỉ giữ được ký ức lịch sử."
    },
    {
      "qNum": 38,
      "id": "c1-03-q31i7",
      "evidenceId": "c1-03-q31p4",
      "type": "Function",
      "stem": "What does the resident's account of deliveries qualify?",
      "options": [
        "The assumption that preserving the bakery aids every traveller",
        "The belief that Gil left by the kitchen",
        "The reliability of all morning interviews",
        "The council's estimate of building costs"
      ],
      "answer": 0,
      "explainVi": "Cùng công trình giúp người này định hướng nhưng cản người khác qua lề hạ thấp."
    },
    {
      "qNum": 39,
      "id": "c1-03-q31i8",
      "evidenceId": "c1-03-q31p5",
      "type": "Purpose",
      "stem": "Why retain the tablet task in the final account?",
      "options": [
        "It was the only test yielding consistent scores",
        "It measured every kind of everyday skill",
        "Map interpretation has a use beyond familiar journeys",
        "It identified precisely which street to rebuild"
      ],
      "answer": 2,
      "explainVi": "Đọc bản đồ có ích khi tới nơi lạ."
    },
    {
      "qNum": 40,
      "id": "c1-03-q31i9",
      "evidenceId": "c1-03-q31p5",
      "type": "Main idea",
      "stem": "Why preserve discrepancies instead of averaging them?",
      "options": [
        "They prove the more difficult task invalid",
        "They remove any need to assess navigation",
        "They give the council a single design priority",
        "They point to different kinds of response"
      ],
      "answer": 3,
      "explainVi": "Kết quả lệch nhau gợi hướng dạy kỹ năng, sửa bài đo hoặc thiết kế phố."
    }
  ]
});
}

{
  const exam = window.VSTEP_EXAMS_C1.find(e => e.id === "c1-03");
  const additions = [
  {
    "part": 0,
    "id": "c1-03-ext-l0",
    "title": "Memory exhibition",
    "lines": [
      {
        "speaker": "Curator",
        "en": "Dates on the labels are the dates when the speakers recalled each event. In some cases the event itself took place thirty years earlier. Arranging the clips by their labels would give you a history of the interviews, not of the events described.",
        "vi": "Ngày trên nhãn là ngày người nói hồi tưởng. Có sự kiện xảy ra trước đó ba mươi năm. Xếp theo nhãn cho lịch sử các buổi phỏng vấn, không phải trình tự sự kiện."
      }
    ],
    "questions": [
      {
        "qNum": 13,
        "stem": "What chronology can be reconstructed directly from the labels?",
        "options": [
          "When the original events occurred",
          "When speakers first met",
          "When recollections were recorded",
          "When the exhibits were acquired"
        ],
        "answer": 2,
        "explainVi": "Nhãn ghi lúc hồi tưởng, khác thời điểm sự kiện."
      }
    ]
  },
  {
    "part": 0,
    "id": "c1-03-ext-l1",
    "title": "Companion ticket",
    "lines": [
      {
        "speaker": "Usher",
        "en": "A companion place is held beside each reserved seat until noon. Afterwards it joins general sale. If your companion is uncertain about coming, confirming your own seat alone won't extend the hold on the adjacent one.",
        "vi": "Chỗ người đi cùng được giữ bên cạnh ghế đã đặt tới trưa rồi mở bán chung. Chỉ xác nhận ghế của bạn không kéo dài thời hạn giữ ghế kế."
      }
    ],
    "questions": [
      {
        "qNum": 14,
        "stem": "What must a visitor understand about confirming a personal seat?",
        "options": [
          "It automatically cancels the companion's place",
          "It prevents the visitor arriving after noon",
          "It transfers the main seat to general sale",
          "It does not secure the neighbouring place beyond noon"
        ],
        "answer": 3,
        "explainVi": "Hai chỗ có điều kiện giữ khác nhau."
      }
    ]
  },
  {
    "part": 0,
    "id": "c1-03-ext-l2",
    "title": "Sound archive loan",
    "lines": [
      {
        "speaker": "Producer",
        "en": "Headphones may be borrowed during the listening visit. We ask for them back before the discussion because some contributors have agreed to a room conversation but not to having their remarks fed through the recording desk.",
        "vi": "Có thể mượn tai nghe khi nghe tư liệu. Xin trả trước thảo luận vì một số người chỉ đồng ý trao đổi trong phòng chứ không đồng ý chuyển lời qua bàn ghi âm."
      }
    ],
    "questions": [
      {
        "qNum": 15,
        "stem": "What distinction explains the change of arrangement?",
        "options": [
          "Discussion requires better-quality headphones",
          "All contributors have requested anonymous seating",
          "Consent to discussion differs from consent to audio routing",
          "Archive recordings can be heard only once"
        ],
        "answer": 2,
        "explainVi": "Đồng ý nói trong phòng không bao hàm đồng ý đưa âm thanh qua thiết bị."
      }
    ]
  },
  {
    "part": 0,
    "id": "c1-03-ext-l3",
    "title": "Volunteer mileage",
    "lines": [
      {
        "speaker": "Treasurer",
        "en": "Mileage begins at the first passenger pickup, unless we specifically asked you to collect the vehicle elsewhere. That exception covers a journey made on our instruction, not a driver's preference for a more convenient car park.",
        "vi": "Tính quãng đường từ điểm đón khách đầu, trừ khi chúng tôi yêu cầu đi lấy xe nơi khác. Ngoại lệ dành cho hành trình được chỉ định, không áp dụng vì tài xế thích bãi đỗ tiện hơn."
      }
    ],
    "questions": [
      {
        "qNum": 16,
        "stem": "Which earlier journey qualifies under the exception?",
        "options": [
          "A route selected for easier parking",
          "Any journey before the passenger is ready",
          "Travel to a driver's preferred pickup point",
          "A detour required by the organiser to obtain the vehicle"
        ],
        "answer": 3,
        "explainVi": "Ngoại lệ cần có yêu cầu đi lấy xe của ban tổ chức."
      }
    ]
  },
  {
    "part": 0,
    "id": "c1-03-ext-l4",
    "title": "Room survey",
    "lines": [
      {
        "speaker": "Coordinator",
        "en": "Ticking quiet means you found the room quiet during your visit. It isn't a promise that the next session will be quiet. Please include the time: an empty rehearsal room tells us little about the same room when the choir arrives.",
        "vi": "Chọn yên tĩnh nghĩa là lúc bạn đến phòng yên, không đảm bảo buổi sau cũng vậy. Xin ghi giờ vì phòng trống khác khi đoàn hợp xướng tới."
      }
    ],
    "questions": [
      {
        "qNum": 17,
        "stem": "Why attach a time to the room rating?",
        "options": [
          "To reserve the room at that time next week",
          "To measure how fast visitors complete forms",
          "To identify which visitor joined the choir",
          "To qualify the conditions under which it was observed"
        ],
        "answer": 3,
        "explainVi": "Đánh giá phụ thuộc thời điểm và hoạt động trong phòng."
      }
    ]
  },
  {
    "part": 1,
    "id": "c1-03-ext-l5",
    "title": "A course for returners",
    "lines": [
      {
        "speaker": "Vi",
        "en": "Our digital class has stopped losing members. I'd like to tell the funders everyone can now keep up.",
        "vi": "Lớp kỹ năng số không còn ai nghỉ. Mình muốn báo nhà tài trợ mọi người giờ theo kịp."
      },
      {
        "speaker": "Hal",
        "en": "Nobody on this month's list has left. But we started asking applicants to send a document as an attachment before joining. My neighbour couldn't get past that stage.",
        "vi": "Không ai trong danh sách tháng này nghỉ. Nhưng ta mới yêu cầu gửi tài liệu đính kèm trước khi vào lớp. Hàng xóm tôi không qua nổi bước đó."
      },
      {
        "speaker": "Vi",
        "en": "We added it because the first lesson uses attachments. I hadn't seen it as a test.",
        "vi": "Thêm vì buổi đầu dùng tệp đính kèm. Mình không nghĩ nó là bài kiểm tra."
      },
      {
        "speaker": "Hal",
        "en": "Its purpose doesn't change its effect. Could people bring a printed page instead? Then we'd know how many need help, rather than discovering only how many managed without us.",
        "vi": "Mục đích không đổi tác động. Họ có thể mang giấy thay thế không? Vậy mới biết bao nhiêu người cần giúp thay vì chỉ biết bao nhiêu người đã tự làm được."
      },
      {
        "speaker": "Vi",
        "en": "I'll record both enquiries and enrolments next month. A lower completion percentage might actually follow if we reach the people we originally meant to teach.",
        "vi": "Tháng sau mình ghi cả người hỏi lẫn đăng ký. Nếu tiếp cận đúng nhóm ban đầu, tỷ lệ hoàn thành có thể giảm."
      }
    ],
    "questions": [
      {
        "qNum": 18,
        "stem": "What limits Vi's claim about keeping up?",
        "options": [
          "Members now attend two classes at once",
          "The first lesson was cancelled",
          "Applicants can be screened out before appearing on the list",
          "Funders have changed the class size"
        ],
        "answer": 2,
        "explainVi": "Điều kiện đính kèm lọc người trước khi thành học viên."
      },
      {
        "qNum": 19,
        "stem": "How does Vi explain the original attachment request?",
        "options": [
          "It was designed to rank their technical ability",
          "It replaced a printed examination",
          "It prepared applicants for lesson content",
          "It reduced the cost of funding applications"
        ],
        "answer": 2,
        "explainVi": "Buổi đầu dùng tệp nên Vi thêm yêu cầu, không coi là thi."
      },
      {
        "qNum": 20,
        "stem": "What would the printed-page option expose?",
        "options": [
          "How quickly enrolled students attach files",
          "The amount spent on each printer",
          "Whether funders read paper reports",
          "Demand concealed by an entry requirement"
        ],
        "answer": 3,
        "explainVi": "Người chưa gửi được tệp vẫn đăng ký được nên nhu cầu hỗ trợ lộ ra."
      },
      {
        "qNum": 21,
        "stem": "Why might a lower completion rate be compatible with improvement?",
        "options": [
          "The teachers would deliberately teach less",
          "The course would count enquiries as completions",
          "All existing members would be removed",
          "The class might reach less prepared intended learners"
        ],
        "answer": 3,
        "explainVi": "Mở rộng tiếp cận nhóm cần dạy có thể khiến tỷ lệ hoàn thành thấp hơn."
      }
    ]
  },
  {
    "part": 1,
    "id": "c1-03-ext-l6",
    "title": "A family album",
    "lines": [
      {
        "speaker": "Mai",
        "en": "Grandfather put the fishing trip after the wedding in his album. Should we use that to date it?",
        "vi": "Ông xếp chuyến câu cá sau đám cưới trong album. Ta dựa vào đó để định ngày nhé?"
      },
      {
        "speaker": "Lin",
        "en": "Look at the page opposite. It's another picture of the harbour, but the boats have different names. He may have grouped them by place.",
        "vi": "Nhìn trang đối diện: cũng cảng đó nhưng tên thuyền khác. Có thể ông nhóm theo nơi."
      },
      {
        "speaker": "Mai",
        "en": "My aunt remembers the wedding dress in the suitcase on the fishing trip. That's independent confirmation, surely?",
        "vi": "Dì nhớ váy cưới ở trong vali chuyến câu cá. Chắc là xác nhận độc lập?"
      },
      {
        "speaker": "Lin",
        "en": "Did she describe it before or after seeing the album? I'm not saying she's mistaken. Two accounts may agree because one helped shape the other.",
        "vi": "Dì kể trước hay sau khi xem album? Mình không nói dì nhớ sai. Hai lời kể có thể giống nhau vì một cái tác động cái kia."
      },
      {
        "speaker": "Mai",
        "en": "Then I'll label it as her recollection and leave the date open. If a dated postcard turns up, it can test the sequence rather than silently replace her account.",
        "vi": "Vậy mình ghi đây là hồi ức của dì và để ngỏ ngày. Nếu có bưu thiếp đề ngày, nó giúp kiểm tra trình tự chứ không âm thầm thay lời kể."
      }
    ],
    "questions": [
      {
        "qNum": 22,
        "stem": "What assumption underlies Mai's first dating proposal?",
        "options": [
          "All photographs show the same boat",
          "The wedding took place at the harbour",
          "Page order reflects time order",
          "Grandfather labelled every suitcase"
        ],
        "answer": 2,
        "explainVi": "Dùng thứ tự trang để định ngày cần giả định album xếp theo thời gian."
      },
      {
        "qNum": 23,
        "stem": "What alternative does Lin infer from the opposite page?",
        "options": [
          "Both journeys occurred on one day",
          "Boat names provide exact dates",
          "The album was assembled by the aunt",
          "Images may be arranged by location"
        ],
        "answer": 3,
        "explainVi": "Cùng cảng dù tên thuyền khác gợi nhóm theo địa điểm."
      },
      {
        "qNum": 24,
        "stem": "Why ask when the aunt saw the album?",
        "options": [
          "To establish whether she attended the wedding",
          "To determine whether the dress was borrowed",
          "To assess independence of the two accounts",
          "To reject relatives as historical sources"
        ],
        "answer": 2,
        "explainVi": "Ký ức có thể chịu ảnh hưởng từ xem album dù không nhất thiết sai."
      },
      {
        "qNum": 25,
        "stem": "What will Mai do with the recollection?",
        "options": [
          "Retain it with its source while withholding a firm date",
          "Discard it until a postcard appears",
          "Present it as an official date",
          "Replace it with the boat names"
        ],
        "answer": 0,
        "explainVi": "Mai ghi nguồn là dì và chưa chốt ngày."
      }
    ]
  },
  {
    "part": 2,
    "id": "c1-03-ext-l7",
    "title": "Who used the bench?",
    "lines": [
      {
        "speaker": "Observer",
        "en": "A council asked me whether its new benches were serving older residents. For a week I counted people actually sitting on them. The result was modest. Then a resident told me she planned her shopping route around a bench she had never sat on. Knowing it was there made a longer trip seem possible. Another resident used the seat to put down his bag while finding his key; I had counted him as a passer-by. I could have widened the definition until nearly every pedestrian qualified as a user, but then the count would cease to tell the council anything specific. Instead I kept the original count and added walk-along interviews about decisions made before leaving home. Those interviews had a limitation too: someone who stayed at home was unlikely to meet an interviewer walking the route. We therefore asked a neighbourhood newsletter to carry an invitation. The replies gave us reasons to investigate, not a representative estimate of how often each reason occurred. When the council finally asked which bench to keep, we could explain why the least occupied seat might matter. We could not promise that every empty seat did.",
        "vi": "Hội đồng hỏi ghế mới có phục vụ người lớn tuổi không. Tôi đếm người ngồi một tuần, số ít. Một cư dân chọn tuyến mua sắm dựa trên chiếc ghế chưa từng ngồi vì biết có chỗ nghỉ nên dám đi xa. Người khác đặt túi lên ghế tìm chìa mà tôi tính là đi ngang. Mở rộng định nghĩa quá mức sẽ mất ý nghĩa của số đếm. Tôi giữ số cũ và phỏng vấn khi đi bộ về quyết định trước lúc ra khỏi nhà. Nhưng khó gặp người ở nhà, nên đăng lời mời trên bản tin. Phản hồi cho lý do để khảo sát chứ không đại diện tần suất mỗi lý do. Chúng tôi giải thích được vì sao ghế ít người ngồi có thể quan trọng, không đảm bảo mọi ghế trống đều vậy."
      }
    ],
    "questions": [
      {
        "qNum": 26,
        "stem": "Which use was invisible because it occurred at the planning stage?",
        "options": [
          "Putting a bag down to find a key",
          "Sitting on a bench during the count",
          "Choosing a route knowing rest would be possible",
          "Reading a newsletter beside the route"
        ],
        "answer": 2,
        "explainVi": "Người phụ nữ lên kế hoạch dựa trên chỗ nghỉ dù chưa từng phải ngồi."
      },
      {
        "qNum": 27,
        "stem": "Why avoid stretching the definition of use indefinitely?",
        "options": [
          "Councillors had banned interviews",
          "A wider definition would exclude shoppers",
          "The least used seats would disappear",
          "The original measure would lose specificity"
        ],
        "answer": 3,
        "explainVi": "Nếu gần mọi người đều thành người dùng thì số đếm ít cung cấp thông tin."
      },
      {
        "qNum": 28,
        "stem": "Who might still be missed by walk-along interviews?",
        "options": [
          "People deterred from setting out at all",
          "People carrying shopping bags",
          "People choosing longer routes",
          "People who sat briefly"
        ],
        "answer": 0,
        "explainVi": "Người ở nhà sẽ không gặp người phỏng vấn dọc đường."
      },
      {
        "qNum": 29,
        "stem": "What evidential status did newsletter replies have?",
        "options": [
          "They established population frequencies",
          "They superseded all occupancy counts",
          "They ranked all benches by necessity",
          "They suggested explanations for further enquiry"
        ],
        "answer": 3,
        "explainVi": "Người tự trả lời không đại diện tần suất các lý do."
      },
      {
        "qNum": 30,
        "stem": "What qualification accompanies the final advice?",
        "options": [
          "Every empty bench should be retained",
          "A bench matters only if someone sits on it",
          "Low occupancy alone neither proves nor disproves value",
          "An interview can predict every route choice"
        ],
        "answer": 2,
        "explainVi": "Có thể ghế ít ngồi hữu ích nhưng không phải mọi ghế trống đều như vậy."
      }
    ]
  },
  {
    "part": 2,
    "id": "c1-03-ext-l8",
    "title": "A borrowed afternoon",
    "lines": [
      {
        "speaker": "Speaker",
        "en": "Our time-exchange scheme lets neighbours earn an hour of assistance by giving an hour of their own. The rule was meant to prevent anyone's time being priced below anyone else's. In the accounts, teaching a tune and carrying a box are identical. In a participant's week they may be quite different. One member can teach whenever a visitor drops in, while another must arrange transport before helping with a box. Equal credits do not erase these unequal conditions. We considered giving extra credit for difficult tasks. Who would decide how difficult an hour felt to the particular person doing it? Instead, we kept the equal unit but allowed participants to describe constraints before accepting a match. We also stopped displaying only the balance of hours. A positive balance sometimes belonged to someone whose requests nobody nearby could fulfil. Calling that person rich in time would be rather like admiring a rail ticket on a line where trains no longer stop. The ticket has not lost its printed value. What has changed is the holder's opportunity to use it. Our next report will therefore include waiting times for requests as well as the hours exchanged.",
        "vi": "Chương trình đổi giờ cho phép giúp hàng xóm một giờ để nhận một giờ hỗ trợ. Quy tắc nhằm định giá thời gian mọi người ngang nhau. Dạy điệu nhạc và khiêng hộp giống trên sổ, nhưng người dạy linh hoạt còn người khiêng cần thu xếp di chuyển. Điểm bằng nhau không xóa điều kiện khác biệt. Chúng tôi cân nhắc thưởng việc khó nhưng ai đánh giá được một giờ khó thế nào với từng người? Vì thế giữ đơn vị ngang nhau, cho khai ràng buộc trước khi ghép. Chúng tôi không chỉ trưng số dư vì người nhiều giờ có thể chẳng tìm được ai đáp ứng nhu cầu gần đó. Giống có vé tuyến tàu không còn dừng: giá in còn nhưng cơ hội dùng đã đổi. Báo cáo tới thêm thời gian chờ bên cạnh số giờ trao đổi."
      }
    ],
    "questions": [
      {
        "qNum": 31,
        "stem": "What principle motivated the equal credit unit?",
        "options": [
          "Equal physical effort for every task",
          "Equal travel distance for every match",
          "Equal balances at the end of each week",
          "Equal valuation of participants' time"
        ],
        "answer": 3,
        "explainVi": "Quy tắc ngăn giờ của người này bị định giá thấp hơn người khác."
      },
      {
        "qNum": 32,
        "stem": "What does the box example demonstrate?",
        "options": [
          "Matching credits can conceal different constraints",
          "Manual work always requires a higher credit",
          "Music lessons take less than an hour",
          "Transport should be excluded from discussion"
        ],
        "answer": 0,
        "explainVi": "Di chuyển cần sắp xếp khiến hai giờ bằng nhau trên sổ khác nhau trong thực tế."
      },
      {
        "qNum": 33,
        "stem": "Why hesitate over bonuses for difficulty?",
        "options": [
          "No participant undertakes difficult work",
          "Every task can be rated from its title",
          "Difficulty depends partly on the individual participant",
          "The scheme cannot record a fraction"
        ],
        "answer": 2,
        "explainVi": "Khó xác định một giờ việc đó nặng đến đâu với từng người."
      },
      {
        "qNum": 34,
        "stem": "What does the rail ticket's printed value correspond to?",
        "options": [
          "The number of neighbours available nearby",
          "The transport cost of delivering a box",
          "A guarantee of immediate assistance",
          "A recorded balance that may be hard to redeem"
        ],
        "answer": 3,
        "explainVi": "Vé còn giá danh nghĩa như số dư giờ nhưng chưa chắc dùng được."
      },
      {
        "qNum": 35,
        "stem": "Which question will the additional reporting help answer?",
        "options": [
          "Whether all hours have identical emotional value",
          "Who deserves the highest hourly rate",
          "How readily a request turns into actual help",
          "How many rail services have been withdrawn"
        ],
        "answer": 2,
        "explainVi": "Thời gian chờ phản ánh khả năng nhận hỗ trợ thực từ số giờ có."
      }
    ]
  }
];
  for (const {part,...rec} of additions) exam.listening[part].recordings.push(rec);
  exam.listening.forEach((p,i)=>{p.partLabel=["Part 1 • Thông báo","Part 2 • Hội thoại","Part 3 • Bài nói"][i];});
}
