export interface ProjectCaseStudy {
  id: string
  number: string
  category: string
  projectType: 'INDIVIDUAL PROJECT' | 'TEAM PROJECT'
  title: string
  summary: string
  description: string
  primaryLanguage: string
  technologies: string[]
  engineeringFocus: string[]
  repositoryUrl: string
  repositoryLabel: string
  liveDemoUrl?: string
  caseStudy: {
    en: { challenge: string; approach: string; decisions: string[]; validation: string[]; limitations: string }
    vi: { challenge: string; approach: string; decisions: string[]; validation: string[]; limitations: string }
  }
}

export const projects: ProjectCaseStudy[] = [
  {
    id: 'triad-backend', number: '01', category: 'BACKEND ENGINEERING', projectType: 'INDIVIDUAL PROJECT',
    title: 'TriAD — Backend',
    summary: 'A modular API foundation built around maintainability, security, and operational reliability.',
    description: 'My main backend engineering project, developed through iterative improvements to architecture, authentication, asynchronous processing, data consistency, testing, and production operations.',
    primaryLanguage: 'TypeScript',
    technologies: ['Node.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ', 'OpenTelemetry'],
    engineeringFocus: [
      'Dependency injection and modular composition separate infrastructure concerns from application logic.',
      'Authentication hardening includes TOTP replay protection and structured token lifecycle handling.',
      'Queue-backed email processing and Redis-backed token storage support asynchronous workflows.',
      'OpenTelemetry traces and health/readiness checks improve operational visibility.',
      'Automated quality gates and backup/recovery acceptance workflows strengthen release confidence.',
    ],
    repositoryUrl: 'https://github.com/Thang4869/TriAD-Backend', repositoryLabel: 'VIEW BACKEND REPOSITORY', liveDemoUrl: 'https://triad-staging-three.vercel.app/',
    caseStudy: {
      en: {
        challenge: 'Build a backend that can evolve beyond a collection of route handlers: responsibilities must stay separated, security-sensitive flows must be deliberate, and operational behavior must be observable.',
        approach: 'The project is organized around modular composition and explicit boundaries. Application behavior is wired through dependency injection while infrastructure concerns such as queues, token storage, database access, and telemetry are kept behind dedicated components.',
        decisions: [
          'Use TypeScript and dependency-injection tokens to make application services depend on contracts rather than concrete infrastructure.',
          'Use Redis-backed token storage for revocation and BullMQ-backed email processing for asynchronous work.',
          'Treat authentication as a lifecycle: include TOTP replay protection and explicit verification-token handling rather than relying only on route-level checks.',
          'Instrument the service with OpenTelemetry and separate liveness/readiness checks to make runtime health easier to inspect.',
          'Keep operational recovery visible through automated backup verification and restore-acceptance workflows.',
        ],
        validation: ['Unit and integration tests cover application and infrastructure boundaries.', 'Architecture checks validate module dependency constraints.', 'CI quality gates, health checks, tracing, and backup/recovery acceptance workflows provide operational evidence.'],
        limitations: 'This is an actively evolving portfolio project. The description focuses on implemented engineering work; it does not claim a commercial user base or independently verified production-scale traffic.',
      },
      vi: {
        challenge: 'Xây dựng backend có thể phát triển vượt khỏi tập hợp route handler: trách nhiệm cần được phân tách, luồng nhạy cảm về bảo mật phải có chủ đích và hoạt động runtime cần quan sát được.',
        approach: 'Dự án sử dụng modular composition và các ranh giới trách nhiệm rõ ràng. Application được kết nối thông qua Dependency Injection; các mối quan tâm hạ tầng như queue, token storage, database và telemetry được đặt sau những component chuyên biệt.',
        decisions: [
          'Sử dụng TypeScript và DI token để application service phụ thuộc vào contract thay vì implementation hạ tầng cụ thể.',
          'Sử dụng Redis-backed token storage cho việc thu hồi token và BullMQ-backed email processing cho tác vụ bất đồng bộ.',
          'Xem authentication là một vòng đời hoàn chỉnh: có TOTP replay protection và xử lý verification token có cấu trúc, không chỉ dựa vào kiểm tra ở route.',
          'Tích hợp OpenTelemetry và tách liveness/readiness checks để dễ kiểm tra sức khỏe runtime.',
          'Đưa khả năng khôi phục vận hành vào quy trình thông qua backup verification và restore-acceptance tự động.',
        ],
        validation: ['Unit test và integration test bao phủ application/infrastructure boundaries.', 'Architecture check kiểm tra các ràng buộc phụ thuộc giữa module.', 'CI quality gates, health checks, tracing và backup/recovery acceptance workflow cung cấp bằng chứng vận hành.'],
        limitations: 'Đây là dự án portfolio vẫn đang được phát triển. Nội dung tập trung vào phần kỹ thuật đã triển khai, không khẳng định có người dùng thương mại hoặc lưu lượng production-scale đã được kiểm chứng độc lập.',
      },
    },
  },
  {
    id: 'triad-frontend', number: '02', category: 'FRONTEND ENGINEERING', projectType: 'INDIVIDUAL PROJECT',
    title: 'TriAD — Frontend',
    summary: 'A component-oriented commerce interface focused on predictable state and accessible interactions.',
    description: 'The frontend counterpart to TriAD Backend, with attention to rendering, controller and service responsibilities, asynchronous interactions, and browser-level quality.',
    primaryLanguage: 'JavaScript',
    technologies: ['JavaScript', 'Vite', 'HTML', 'CSS', 'Vitest', 'Playwright'],
    engineeringFocus: [
      'UI responsibilities are separated across services, controllers, and renderers.',
      'Asynchronous product loading and cart interactions use explicit state coordination.',
      'Pending debounced filter callbacks are cancelled when a reset action takes place.',
      'Accessible controls and safer dynamic rendering improve usability and reduce injection risks.',
      'Unit and browser-level tests validate behavior across important user journeys.',
    ],
    repositoryUrl: 'https://github.com/Thang4869/TriAD-12', repositoryLabel: 'VIEW FRONTEND REPOSITORY', liveDemoUrl: 'https://triad-staging-three.vercel.app/',
    caseStudy: {
      en: {
        challenge: 'Keep a commerce interface predictable as product loading, filtering, cart actions, and rendering interact asynchronously.',
        approach: 'The frontend separates services, controllers, and renderers so data access, interaction flow, and DOM output have clearer responsibilities. Improvements are made incrementally against concrete user journeys.',
        decisions: [
          'Keep product and cart behavior coordinated through service/controller boundaries instead of mixing all behavior into rendering code.',
          'Cancel pending debounced filtering when Reset is activated so stale callbacks cannot overwrite the reset state.',
          'Use safer DOM rendering patterns and accessible control semantics for interactive product actions.',
          'Exercise important flows with unit tests and browser-level tests rather than relying on visual inspection alone.',
        ],
        validation: ['Vitest unit tests cover focused business and UI behavior.', 'Playwright tests exercise browser workflows.', 'Lint and production build checks are part of the development quality loop.'],
        limitations: 'This is an individual portfolio project. The case study describes the frontend scope and does not imply that every backend or deployment concern is owned by this repository.',
      },
      vi: {
        challenge: 'Giữ giao diện thương mại điện tử có trạng thái dễ dự đoán khi tải sản phẩm, lọc dữ liệu, thao tác giỏ hàng và rendering diễn ra bất đồng bộ.',
        approach: 'Frontend phân tách services, controllers và renderers để data access, luồng tương tác và DOM output có trách nhiệm rõ hơn. Các cải tiến được thực hiện từng bước dựa trên hành trình người dùng cụ thể.',
        decisions: [
          'Điều phối hành vi product và cart qua ranh giới service/controller thay vì trộn toàn bộ logic vào rendering.',
          'Hủy callback debounce đang chờ khi Reset được kích hoạt để callback cũ không ghi đè trạng thái reset.',
          'Sử dụng cách render DOM an toàn hơn và semantic accessibility cho các thao tác sản phẩm.',
          'Kiểm thử các luồng quan trọng bằng unit test và browser-level test thay vì chỉ kiểm tra bằng mắt.',
        ],
        validation: ['Vitest unit test bao phủ các hành vi business/UI trọng tâm.', 'Playwright kiểm tra workflow trên trình duyệt.', 'Lint và production build nằm trong vòng lặp kiểm tra chất lượng.'],
        limitations: 'Đây là dự án portfolio cá nhân. Case study mô tả phạm vi frontend và không ngụ ý mọi vấn đề backend hoặc deployment đều thuộc repository này.',
      },
    },
  },
  {
    id: 'visual-asset-hub', number: '03', category: 'FULL-STACK / .NET', projectType: 'INDIVIDUAL PROJECT',
    title: 'Visual Asset Hub',
    summary: 'A self-directed digital asset management application built while exploring a production-oriented architecture.',
    description: 'My first substantial independent attempt at building a full-stack application. The project explores asset organization, collections, tagging, collaboration, and backend design. Its implementation is an ongoing learning experience and is not presented as equally mature as TriAD.',
    primaryLanguage: 'C#',
    technologies: ['C#', '.NET 9', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'Redis', 'React', 'SignalR', 'Docker'],
    engineeringFocus: [
      'Explored a modular monolith structure with vertical feature organization and CQRS patterns.',
      'Implemented asset and collection management concepts with tagging and role-based access.',
      'Worked with PostgreSQL, Entity Framework Core, Redis, and real-time communication.',
      'Applied design patterns while learning how to balance architectural ambition with implementation consistency.',
    ],
    repositoryUrl: 'https://github.com/Thang4869/Visual-Asset-Hub', repositoryLabel: 'VIEW PROJECT REPOSITORY',
    liveDemoUrl: 'https://visual-asset-hub-three.vercel.app',
    caseStudy: {
      en: {
        challenge: 'Create a practical workspace for organizing digital resources such as images, links, colors, and documents, while exploring how a full-stack application can be structured for future growth.',
        approach: 'The project combines an ASP.NET Core backend with a React frontend. The domain explores assets, collections, tags, access roles, and real-time updates, with a modular organization intended to keep feature concerns understandable.',
        decisions: [
          'Explore modular monolith and vertical feature organization rather than splitting the first version into distributed services.',
          'Use Entity Framework Core with PostgreSQL and Redis as part of the backend data and caching ecosystem.',
          'Explore CQRS-style separation for asset workflows and SignalR for real-time synchronization.',
          'Keep the project honest as a first substantial solo full-stack effort: architectural exploration is not presented as proof that every area is production-hardened.',
        ],
        validation: ['The repository includes backend tests and project documentation.', 'Docker Compose describes a local multi-service development environment.', 'A public demo URL is listed in the repository metadata; availability should be checked when presenting it.'],
        limitations: 'This was a solo project and an early substantial full-stack attempt. Its implementation is still a learning process and should not be represented as equally mature or production-ready as TriAD.',
      },
      vi: {
        challenge: 'Tạo không gian làm việc để tổ chức tài nguyên số như hình ảnh, liên kết, màu sắc và tài liệu, đồng thời tìm hiểu cách cấu trúc một ứng dụng full-stack có thể mở rộng về sau.',
        approach: 'Dự án kết hợp ASP.NET Core backend với React frontend. Domain tập trung vào assets, collections, tags, access roles và real-time updates; cấu trúc module nhằm giúp trách nhiệm từng tính năng dễ hiểu hơn.',
        decisions: [
          'Khám phá modular monolith và vertical feature organization thay vì tách phiên bản đầu thành distributed services.',
          'Sử dụng Entity Framework Core với PostgreSQL và Redis trong hệ sinh thái dữ liệu/cache backend.',
          'Tìm hiểu CQRS-style separation cho asset workflows và SignalR cho real-time synchronization.',
          'Trình bày trung thực đây là nỗ lực full-stack cá nhân đáng kể đầu tiên: việc khám phá kiến trúc không đồng nghĩa mọi khu vực đã được harden ở mức production.',
        ],
        validation: ['Repository có backend tests và tài liệu dự án.', 'Docker Compose mô tả môi trường phát triển local gồm nhiều service.', 'URL demo công khai được liệt kê trong metadata repository; cần kiểm tra khả dụng trước khi giới thiệu.'],
        limitations: 'Đây là dự án cá nhân và là lần đầu thực hiện full-stack ở quy mô đáng kể. Implementation vẫn là quá trình học tập, không nên mô tả có độ trưởng thành hoặc production-ready ngang TriAD.',
      },
    },
  },
  {
    id: 'mamnon', number: '04', category: 'MOBILE APPLICATION', projectType: 'TEAM PROJECT',
    title: 'MamNon',
    summary: 'A preschool management application with mobile experiences for parents, teachers, and students.',
    description: 'A team-based academic project with Web and Mobile versions. I contributed to the Flutter Mobile application, adapting workflows for mobile use. This was an early learning project, so its architecture and implementation are not yet production-grade.',
    primaryLanguage: 'Dart',
    technologies: ['Flutter', 'Dart', 'Material Design', 'REST API', 'HTTP', 'JSON'],
    engineeringFocus: [
      'Developed the student profile experience and related data models.',
      'Implemented notification interactions, including read status and notification details.',
      'Integrated authentication-related API flows and passed user information between screens.',
      'Worked with Flutter widgets, navigation, asynchronous HTTP requests, and local JSON data.',
      'Collaborated through GitHub pull requests as part of a multi-member academic project.',
    ],
    repositoryUrl: 'https://github.com/Thang4869/MamNon', repositoryLabel: 'VIEW PROJECT REPOSITORY',
    caseStudy: {
      en: {
        challenge: 'Adapt a preschool-management web concept into a usable mobile experience for the project’s parent, teacher, and student workflows.',
        approach: 'The team project had Web and Mobile versions. My contribution focused on the Flutter Mobile application, implementing selected screens and connecting them to API-related flows.',
        decisions: [
          'Use Flutter widgets and navigation to build mobile-specific screens and transitions.',
          'Implement student profile and notification experiences, including read state and detail views.',
          'Handle asynchronous HTTP requests and pass relevant user information between screens.',
          'Coordinate changes with teammates through GitHub pull requests.',
        ],
        validation: ['The repository provides source code for the academic project.', 'The described contribution is limited to the Mobile portion and does not claim ownership of the team’s entire Web and Mobile product.'],
        limitations: 'This is an early academic team project. The contribution described here is the Flutter Mobile portion; the overall application is not represented as production-grade.',
      },
      vi: {
        challenge: 'Chuyển một ý tưởng quản lý mầm non trên Web thành trải nghiệm Mobile phù hợp với các workflow dành cho phụ huynh, giáo viên và học sinh.',
        approach: 'Dự án nhóm có cả phiên bản Web và Mobile. Phần đóng góp của tôi tập trung vào Flutter Mobile, triển khai một số màn hình và kết nối với các luồng liên quan đến API.',
        decisions: [
          'Sử dụng Flutter widgets và navigation để xây dựng màn hình, luồng chuyển trang dành cho thiết bị di động.',
          'Triển khai trải nghiệm hồ sơ học sinh và thông báo, bao gồm trạng thái đã đọc và màn hình chi tiết.',
          'Xử lý HTTP request bất đồng bộ và truyền thông tin người dùng cần thiết giữa các màn hình.',
          'Phối hợp thay đổi với thành viên khác thông qua GitHub pull requests.',
        ],
        validation: ['Repository cung cấp source code của dự án học thuật.', 'Phạm vi mô tả giới hạn ở phần Mobile, không nhận toàn bộ sản phẩm Web và Mobile của nhóm là đóng góp cá nhân.'],
        limitations: 'Đây là dự án nhóm ở giai đoạn học thuật ban đầu. Phần đóng góp được mô tả là Flutter Mobile; không khẳng định toàn bộ ứng dụng đạt production-grade.',
      },
    },
  },
  {
    id: 'tmdt', number: '05', category: 'WEB DEVELOPMENT', projectType: 'INDIVIDUAL PROJECT',
    title: 'TMDT — E-commerce Website',
    summary: 'An early individual academic project exploring the foundations of an online shopping application.',
    description: 'Built independently as an early learning project. It provided hands-on practice with a Node.js and Express backend, SQL Server data, and a basic web interface.',
    primaryLanguage: 'JavaScript',
    technologies: ['Node.js', 'Express.js', 'SQL Server', 'HTML', 'CSS', 'JavaScript'],
    engineeringFocus: [
      'Practiced building server-side routes and handling web application requests.',
      'Worked with relational data using SQL Server.',
      'Connected a basic browser interface to backend functionality.',
      'Established foundational experience with end-to-end web application development.',
    ],
    repositoryUrl: 'https://github.com/Thang4869/TMDT', repositoryLabel: 'VIEW PROJECT REPOSITORY',
    caseStudy: {
      en: {
        challenge: 'Understand the end-to-end foundations of an online shopping application, from browser interactions to server-side request handling and relational data.',
        approach: 'The project was built independently as an early academic exercise, using a Node.js and Express backend, SQL Server, and a basic web interface.',
        decisions: [
          'Use Express routes to organize server-side request handling.',
          'Practice relational data access with SQL Server.',
          'Connect basic browser interactions to backend functionality.',
          'Treat the project as foundational learning rather than a claim of mature commerce architecture.',
        ],
        validation: ['The source repository is available for code inspection.', 'The project description is intentionally scoped as an early academic implementation.'],
        limitations: 'This is an early learning project. It is useful as evidence of foundational web development practice, not as evidence of a production e-commerce system.',
      },
      vi: {
        challenge: 'Tìm hiểu nền tảng end-to-end của một ứng dụng mua sắm trực tuyến, từ tương tác trình duyệt đến xử lý request phía server và dữ liệu quan hệ.',
        approach: 'Dự án được thực hiện cá nhân trong giai đoạn học thuật ban đầu, sử dụng Node.js và Express backend, SQL Server cùng giao diện web cơ bản.',
        decisions: [
          'Sử dụng Express routes để tổ chức xử lý request phía server.',
          'Thực hành truy cập dữ liệu quan hệ bằng SQL Server.',
          'Kết nối tương tác cơ bản trên trình duyệt với chức năng backend.',
          'Xem dự án là nền tảng học tập, không phải minh chứng cho kiến trúc thương mại điện tử trưởng thành.',
        ],
        validation: ['Source repository có thể được kiểm tra trực tiếp.', 'Mô tả dự án được giới hạn trung thực ở mức triển khai học thuật ban đầu.'],
        limitations: 'Đây là dự án học tập giai đoạn đầu. Nó thể hiện thực hành nền tảng về web development, không phải bằng chứng của một hệ thống thương mại điện tử production.',
      },
    },
  },
]
