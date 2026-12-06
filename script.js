// Translations
const translations = {
    vi: {
        // Navigation
        nav_home: "Trang chủ",
        nav_features: "Tính năng",
        nav_technology: "Công nghệ",
        nav_benefits: "Ưu thế",
        nav_projects: "Dự án",
        nav_contact: "Liên hệ",
        
        // Hero
        hero_title: "VDCIM",
        hero_subtitle: "Giải pháp \"All-in-One\" - Make in Vietnam - Led by Viettel",
        stat_datacenters: "Data Centers",
        stat_racks: "Racks",
        stat_devices: "Thiết bị hạ tầng",
        stat_servers: "Servers",
        btn_contact: "Liên hệ ngay",
        btn_learn: "Tìm hiểu thêm",
        
        // Video Section
        video_title: "VDCIM trong hành động",
        video_subtitle: "Khám phá các tính năng và công nghệ của VDCIM",
        
        // Overview
        overview_title: "VDCIM - Giải pháp \"Make in Vietnam\"",
        overview_subtitle: "Nền tảng quản trị hạ tầng trung tâm dữ liệu toàn diện",
        overview_allinone_title: "NỀN TẢNG \"ALL-IN-ONE\"",
        overview_allinone_desc: "Phát triển bởi Viettel, quản lý toàn diện hạ tầng trung tâm dữ liệu (DC) trên một nền tảng duy nhất. Hợp nhất giám sát, vận hành, bảo mật, phân tích dữ liệu và tối ưu năng lượng xanh trong cùng hệ thống.",
        overview_tech_title: "LÀM CHỦ CÔNG NGHỆ",
        overview_tech_desc: "Sản phẩm công nghệ cao \"Make in Vietnam\" - Sẵn sàng cạnh tranh trên thị trường quốc tế.",
        award_1: "Giải thưởng chuyển đổi số quốc gia 2025",
        award_2: "Top 10 sản phẩm công nghệ số chiến lược xuất sắc - Giải thưởng Make in VietNam của bộ khoa học công nghệ - chính phủ Việt Nam",
        
        // Features
        features_title: "Tính năng hệ thống",
        features_subtitle: "Giải pháp toàn diện cho quản trị Data Center",
        feature_1_title: "Quản lý toàn trình",
        feature_1_desc: "Quản lý toàn trình việc thiết kế - triển khai - vận hành DC theo chuẩn Uptime",
        feature_1_detail: "Mọi không gian, thiết bị, kết nối được quản trị chi tiết và rõ ràng phục vụ vận hành hiệu quả",
        feature_2_title: "Giám sát thời gian thực",
        feature_2_desc: "Giám sát tham số tập trung theo thời gian thực với cảnh báo tức thời",
        feature_2_detail: "Dynamic Visualization Builder - Trình thiết kế màn hình giám sát tùy biến theo thời gian thực. Người dùng tự xây dựng giao diện giám sát mà không cần lập trình. Mang lại trải nghiệm trực quan, linh hoạt và phù hợp với nhiều kịch bản vận hành.",
        feature_3_title: "Quản lý tài nguyên",
        feature_3_desc: "Quản lý tài nguyên và không gian DC hiệu quả",
        feature_3_detail: "Dashboard tổng quan quản lý tài nguyên DC toàn diện. Theo dõi công suất, không gian, thiết bị và tối ưu hóa sử dụng tài nguyên theo thời gian thực.",
        feature_4_title: "Tối ưu thông minh",
        feature_4_desc: "Phân tích xu hướng, dữ liệu lớn và tối ưu năng lượng DC",
        feature_4_detail: "Dynamic Cooling Optimizer - Giải pháp tối ưu năng lượng, tự loại bỏ hotspot, dựa trên mô hình deep learning do Viettel tự nghiên cứu.",
        feature_5_title: "Bản sao số 3D",
        feature_5_desc: "Mô hình bản sao số trực quan hạ tầng DC tỷ lệ 1:1",
        feature_5_detail: "Xây dựng bản sao số của toàn bộ phòng máy theo tỷ lệ thực, giúp trực quan hóa cơ sở hạ tầng và hỗ trợ vận hành hiệu quả. Khả năng thể hiện giám sát tham số vận hành trên bản sao số theo thời gian thực.",
        feature_6_title: "Trợ lý ảo AI",
        feature_6_desc: "Trợ lý ảo AI hỗ trợ vận hành thông minh",
        feature_6_detail: "Trợ lý ảo AI thông minh hỗ trợ vận hành tự động. Phân tích dữ liệu, đưa ra khuyến nghị và giải đáp thắc mắc nhanh chóng, giúp tối ưu hóa quy trình vận hành Data Center.",
        feature_7_title: "Bộ não AI cho Data Center",
        feature_7_desc: "Tổng quan nền tảng VDCIM: bản sao số, giám sát tập trung và AI",
        feature_7_detail: "Video giới thiệu tổng thể VDCIM: bản sao số 3D, giám sát vận hành tập trung, AI dự đoán và tối ưu, giúp tiết kiệm 5–20% công suất làm mát.",
        feature_8_title: "Làm mát bằng chất lỏng",
        feature_8_desc: "Mô phỏng 3D giải pháp Liquid Cooling cho Data Center",
        feature_8_detail: "Mô phỏng 3D công nghệ làm mát bằng chất lỏng: tấm cold plate trên chip, hai vòng tuần hoàn, cooling module và cơ chế an toàn, dự phòng.",
        feature_9_title: "Mô phỏng sự cố nguồn điện",
        feature_9_desc: "Mô phỏng các kịch bản mất nguồn trên sơ đồ single-line",
        feature_9_detail: "Sơ đồ single-line nguồn IT tương tác, mô phỏng từng tình huống mất lộ lưới: UPS chuyển sang ắc quy, máy phát tiếp quản tải, theo dõi công suất từng nhánh.",
        feature_11_title: "Cảnh báo &amp; quản lý sự cố",
        feature_11_desc: "Cảnh báo trực quan, báo lỗi và quản lý bảo trì",
        feature_11_detail: "Cảnh báo trực quan và giám sát alarm thông minh theo mức độ nghiêm trọng, kết hợp báo lỗi và quản lý bảo trì hiệu quả; tích hợp quản lý tài sản và theo dõi PUE.",
        demo_badge: "Xem demo",
        
        // Technology
        tech_title: "Công nghệ cốt lõi",
        tech_subtitle: "Kiến trúc công nghệ đột phá",
        tech_1_title: "Tính sẵn sàng cao",
        tech_1_item_1: "Kiến trúc cluster linh hoạt, mở rộng cho DC lớn",
        tech_1_item_2: "Triển khai trên cloud riêng với DC chính & dự phòng",
        tech_1_item_3: "Hỗ trợ đa giao thức (SNMP, Modbus, BACnet)",
        tech_1_item_4: "Sao lưu tự động và phục hồi nhanh",
        tech_2_title: "Bảo mật đa tầng",
        tech_2_item_1: "Phân vùng mạng độc lập (App, DMZ, LAB)",
        tech_2_item_2: "Bảo mật đa tầng với firewall công nghiệp, IDS/IPS, UTM",
        tech_2_item_3: "Giao tiếp mã hóa SSL/TLS, xác thực đa yếu tố",
        tech_2_item_4: "Tuân thủ tiêu chuẩn ISO/IEC 27001",
        tech_3_title: "AI & Digital Twin",
        tech_3_item_1: "Bản sao số 3D tỷ lệ 1:1 của toàn bộ phòng máy",
        tech_3_item_2: "AI dự đoán sự cố và tối ưu năng lượng",
        tech_3_item_3: "Machine Learning phân tích xu hướng",
        tech_3_item_4: "Tự động hóa vận hành thông minh",
        
        // Benefits
        benefits_title: "Ưu thế cạnh tranh",
        benefits_subtitle: "Giá trị vượt trội cho khách hàng",
        benefit_1_title: "Chi phí cạnh tranh",
        benefit_1_desc: "Giảm chi phí đầu tư so với vendor quốc tế",
        benefit_2_title: "Tiết kiệm thời gian",
        benefit_2_desc: "Giảm thời gian triển khai",
        benefit_3_title: "Green DC",
        benefit_3_desc: "Tối ưu năng lượng, giảm phát thải carbon",
        benefit_4_title: "Hỗ trợ 24/7",
        benefit_4_desc: "Đội ngũ kỹ thuật chuyên nghiệp, sẵn sàng hỗ trợ",
        benefit_5_title: "End-to-End Solution",
        benefit_5_desc: "Thiết kế, triển khai, bảo mật và vận hành toàn diện",
        benefit_6_title: "Independent & Flexible Platform",
        benefit_6_desc: "Nền tảng độc lập & linh hoạt — Toàn quyền kiểm soát thiết lập và vận hành, dễ dàng tùy biến mà không phụ thuộc vendor.",

        // Projects
        projects_title: "Các dự án đã triển khai",
        projects_subtitle: "11 Data Center đạt chuẩn quốc tế Tier III",
        project_hla_title: "Hoa Lac DC",
        project_hla_desc: "2400 rack",
        project_hl1_title: "Hoa Lac DC",
        project_hl1_desc: "Phòng điều hành",
        project_hl2_title: "Hoa Lac DC",
        project_hl2_desc: "Phòng điều hành",
        project_nth_title: "Nguyen Thanh Han DC",
        project_nth_desc: "265 rack",
        project_tp_title: "Tan Phu Trung DC",
        project_tp_desc: "10k rack",
        project_hkh2_title: "Hoa Khanh 2 DC",
        project_hkh2_desc: "1000 rack - Dự kiến vận hành 2027",
        project_hkh2_landscape_title: "Hoa Khanh 2 DC",
        project_hkh2_landscape_desc: "Cảnh quan tổng thể",
        
        // Contact
        contact_title: "Liên hệ với chúng tôi",
        contact_subtitle: "Để được tư vấn chi tiết về giải pháp VDCIM",
        contact_info_title: "Thông tin liên hệ",
        contact_phone: "Điện thoại",
        form_name: "Họ và tên *",
        form_email: "Email *",
        form_phone: "Số điện thoại *",
        form_company: "Công ty",
        form_message: "Nội dung *",
        form_submit: "Gửi thông tin",
        qr_scan: "Quét mã QR để liên hệ nhanh",
        
        // Footer
        footer_desc: "VDCIM - Nền tảng quản trị hạ tầng số quốc gia<br>Make in Vietnam - Led by Viettel",
        footer_product: "Sản phẩm",
        footer_company: "Công ty",
        footer_connect: "Kết nối",
        footer_copyright: "&copy; 2026 Viettel Networks"
    },
    en: {
        // Navigation
        nav_home: "Home",
        nav_features: "Features",
        nav_technology: "Technology",
        nav_benefits: "Benefits",
        nav_projects: "Projects",
        nav_contact: "Contact",
        
        // Hero
        hero_title: "VDCIM",
        hero_subtitle: "All-in-One Solution - Made in Vietnam - Led by Viettel",
        stat_datacenters: "Data Centers",
        stat_racks: "Racks",
        stat_devices: "Infrastructure Devices",
        stat_servers: "Servers",
        btn_contact: "Contact Now",
        btn_learn: "Learn More",
        
        // Video Section
        video_title: "VDCIM in Action",
        video_subtitle: "Explore VDCIM features and technology",
        
        // Overview
        overview_title: "VDCIM - Made in Vietnam Solution",
        overview_subtitle: "Comprehensive Data Center Infrastructure Management Platform",
        overview_allinone_title: "ALL-IN-ONE PLATFORM",
        overview_allinone_desc: "Developed by Viettel, comprehensively managing data center (DC) infrastructure on a single platform. Integrating monitoring, operations, security, data analytics, and green energy optimization in the same system.",
        overview_tech_title: "TECHNOLOGY MASTERY",
        overview_tech_desc: "High-tech product \"Made in Vietnam\" - Ready to compete in the international market.",
        award_1: "National Digital Transformation Award 2025",
        award_2: "Top 10 Outstanding Strategic Digital Technology Products - Make in Vietnam Award by Ministry of Science and Technology - Government of Vietnam",
        
        // Features
        features_title: "System Features",
        features_subtitle: "Comprehensive Solution for Data Center Management",
        feature_1_title: "End-to-End Management",
        feature_1_desc: "Complete management of DC design - deployment - operation according to Uptime standards",
        feature_1_detail: "Every space, device, and connection is managed in detail and clearly for efficient operations",
        feature_2_title: "Real-time Monitoring",
        feature_2_desc: "Centralized real-time parameter monitoring with instant alerts",
        feature_2_detail: "Dynamic Visualization Builder - Real-time customizable monitoring screen designer. Users build monitoring interfaces without programming. Delivers intuitive, flexible experience suitable for various operational scenarios.",
        feature_3_title: "Resource Management",
        feature_3_desc: "Efficient management of DC resources and space",
        feature_3_detail: "Comprehensive DC resource management dashboard. Monitor capacity, space, equipment and optimize resource utilization in real-time.",
        feature_4_title: "Smart Optimization",
        feature_4_desc: "Trend analysis, big data, and DC energy optimization",
        feature_4_detail: "Dynamic Cooling Optimizer - Energy optimization solution, automatic hotspot removal, based on deep learning model researched by Viettel.",
        feature_5_title: "3D Digital Twin",
        feature_5_desc: "Visual 3D digital twin model of DC infrastructure at 1:1 scale",
        feature_5_detail: "Build digital twin of entire facility to real scale, enabling infrastructure visualization and efficient operations support. Real-time operational parameter monitoring on digital twin.",
        feature_6_title: "AI Virtual Assistant",
        feature_6_desc: "AI virtual assistant for smart operations support",
        feature_6_detail: "Intelligent AI virtual assistant for automated operations support. Analyzes data, provides recommendations and answers questions quickly, helping optimize Data Center operations processes.",
        feature_7_title: "AI Brain for the Data Center",
        feature_7_desc: "VDCIM overview: digital twin, centralized monitoring and AI",
        feature_7_detail: "Overview of the VDCIM platform: 3D digital twin, centralized operations monitoring, AI prediction and optimization, saving 5–20% of cooling power.",
        feature_8_title: "Liquid Cooling",
        feature_8_desc: "3D simulation of Liquid Cooling for Data Centers",
        feature_8_detail: "3D simulation of liquid cooling technology: cold plates on chips, two circulation loops, cooling modules, and safety and redundancy mechanisms.",
        feature_9_title: "Power Failure Simulation",
        feature_9_desc: "Simulate power-loss scenarios on the single-line diagram",
        feature_9_detail: "Interactive single-line diagram of IT power that simulates each grid-loss scenario: UPS switching to battery, generators taking over the load, and per-branch power tracking.",
        feature_11_title: "Alerts &amp; Incident Management",
        feature_11_desc: "Visual alerts, fault reporting and maintenance management",
        feature_11_detail: "Visual alerts and smart alarm monitoring by severity, with efficient fault reporting and maintenance management, plus asset management and PUE tracking.",
        demo_badge: "View demo",
        
        // Technology
        tech_title: "Core Technology",
        tech_subtitle: "Breakthrough Technology Architecture",
        tech_1_title: "High Availability",
        tech_1_item_1: "Flexible cluster architecture, scalable for large DCs",
        tech_1_item_2: "Deployment on private cloud with main & backup DC",
        tech_1_item_3: "Multi-protocol support (SNMP, Modbus, BACnet)",
        tech_1_item_4: "Automatic backup and quick recovery",
        tech_2_title: "Multi-layer Security",
        tech_2_item_1: "Independent network zones (App, DMZ, LAB)",
        tech_2_item_2: "Multi-layer security with industrial firewall, IDS/IPS, UTM",
        tech_2_item_3: "SSL/TLS encrypted communication, multi-factor authentication",
        tech_2_item_4: "Compliant with ISO/IEC 27001 standards",
        tech_3_title: "AI & Digital Twin",
        tech_3_item_1: "3D digital twin at 1:1 scale of entire machine room",
        tech_3_item_2: "AI-powered incident prediction and energy optimization",
        tech_3_item_3: "Machine Learning for trend analysis",
        tech_3_item_4: "Intelligent operations automation",
        
        // Benefits
        benefits_title: "Competitive Advantages",
        benefits_subtitle: "Superior Value for Customers",
        benefit_1_title: "Competitive Cost",
        benefit_1_desc: "Reduce investment costs compared to international vendors",
        benefit_2_title: "Time Saving",
        benefit_2_desc: "Reduce deployment time",
        benefit_3_title: "Green DC",
        benefit_3_desc: "Energy optimization, carbon emission reduction",
        benefit_4_title: "24/7 Support",
        benefit_4_desc: "Professional technical team, ready to support",
        benefit_5_title: "End-to-End Solution",
        benefit_5_desc: "Comprehensive design, deployment, security and operations",
        benefit_6_title: "Independent & Flexible Platform",
        benefit_6_desc: "Independent & Flexible Platform — full control of setup and operations, easy customization without vendor dependency.",

        // Projects
        projects_title: "Deployed Projects",
        projects_subtitle: "11 Data Centers with International Tier III Standards",
        project_hla_title: "Hoa Lac DC",
        project_hla_desc: "2400 racks",
        project_hl1_title: "Hoa Lac DC",
        project_hl1_desc: "Control Room",
        project_hl2_title: "Hoa Lac DC",
        project_hl2_desc: "Control Room",
        project_nth_title: "Nguyen Thanh Han DC",
        project_nth_desc: "265 racks",
        project_tp_title: "Tan Phu Trung DC",
        project_tp_desc: "10k racks",
        project_hkh2_title: "Hoa Khanh 2 DC",
        project_hkh2_desc: "1000 racks - Expected operation 2027",
        project_hkh2_landscape_title: "Hoa Khanh 2 DC",
        project_hkh2_landscape_desc: "Overall landscape",
        
        // Contact
        contact_title: "Contact Us",
        contact_subtitle: "For detailed consultation on VDCIM solution",
        contact_info_title: "Contact Information",
        contact_phone: "Phone",
        form_name: "Full Name *",
        form_email: "Email *",
        form_phone: "Phone Number *",
        form_company: "Company",
        form_message: "Message *",
        form_submit: "Submit",
        qr_scan: "Scan QR code for quick contact",
        
        // Footer
        footer_desc: "VDCIM - National Digital Infrastructure Management Platform<br>Made in Vietnam - Led by Viettel",
        footer_product: "Product",
        footer_company: "Company",
        footer_connect: "Connect",
        footer_copyright: "&copy; 2026 Viettel Networks"
    },
    es: {
        // Navigation
        nav_home: "Inicio",
        nav_features: "Características",
        nav_technology: "Tecnología",
        nav_benefits: "Beneficios",
        nav_projects: "Proyectos",
        nav_contact: "Contacto",
        
        // Hero
        hero_title: "VDCIM",
        hero_subtitle: "Solución Todo en Uno - Hecho en Vietnam - Liderado por Viettel",
        stat_datacenters: "Centros de Datos",
        stat_racks: "Racks",
        stat_devices: "Dispositivos de Infraestructura",
        stat_servers: "Servidores",
        btn_contact: "Contactar Ahora",
        btn_learn: "Más Información",
        
        // Video Section
        video_title: "VDCIM en Acción",
        video_subtitle: "Explore las características y tecnología de VDCIM",
        
        // Overview
        overview_title: "VDCIM - Solución Hecha en Vietnam",
        overview_subtitle: "Plataforma Integral de Gestión de Infraestructura de Centros de Datos",
        overview_allinone_title: "PLATAFORMA TODO EN UNO",
        overview_allinone_desc: "Desarrollado por Viettel, gestiona de manera integral la infraestructura del centro de datos (DC) en una plataforma única. Integra monitoreo, operaciones, seguridad, análisis de datos y optimización de energía verde en el mismo sistema.",
        overview_tech_title: "DOMINIO TECNOLÓGICO",
        overview_tech_desc: "Producto de alta tecnología \"Hecho en Vietnam\" - Listo para competir en el mercado internacional.",
        award_1: "Premio Nacional de Transformación Digital 2025",
        award_2: "Top 10 Productos de Tecnología Digital Estratégica Sobresalientes - Premio Hecho en Vietnam del Ministerio de Ciencia y Tecnología - Gobierno de Vietnam",
        
        // Features
        features_title: "Características del Sistema",
        features_subtitle: "Solución Integral para la Gestión de Centros de Datos",
        feature_1_title: "Gestión de Extremo a Extremo",
        feature_1_desc: "Gestión completa del diseño - implementación - operación del DC según estándares Uptime",
        feature_1_detail: "Cada espacio, dispositivo y conexión se gestiona detalladamente para operaciones eficientes",
        feature_2_title: "Monitoreo en Tiempo Real",
        feature_2_desc: "Monitoreo centralizado de parámetros en tiempo real con alertas instantáneas",
        feature_2_detail: "Dynamic Visualization Builder - Diseñador de pantallas de monitoreo personalizables en tiempo real. Los usuarios construyen interfaces sin programación. Ofrece experiencia intuitiva y flexible para diversos escenarios operativos.",
        feature_3_title: "Gestión de Recursos",
        feature_3_desc: "Gestión eficiente de recursos y espacio del DC",
        feature_3_detail: "Panel de gestión integral de recursos del DC. Monitorea capacidad, espacio, equipos y optimiza utilización de recursos en tiempo real.",
        feature_4_title: "Optimización Inteligente",
        feature_4_desc: "Análisis de tendencias, big data y optimización de energía del DC",
        feature_4_detail: "Dynamic Cooling Optimizer - Solución de optimización energética, eliminación automática de puntos calientes, basada en modelo de deep learning investigado por Viettel.",
        feature_5_title: "Gemelo Digital 3D",
        feature_5_desc: "Modelo visual de gemelo digital 3D de infraestructura DC a escala 1:1",
        feature_5_detail: "Construye gemelo digital de toda la instalación a escala real, permitiendo visualización de infraestructura y soporte operativo eficiente. Monitoreo de parámetros operativos en tiempo real sobre el gemelo digital.",
        feature_6_title: "Asistente Virtual AI",
        feature_6_desc: "Asistente virtual AI para soporte de operaciones inteligentes",
        feature_6_detail: "Asistente virtual AI inteligente para soporte de operaciones automatizadas. Analiza datos, proporciona recomendaciones y responde preguntas rápidamente, ayudando a optimizar procesos operativos del Data Center.",
        feature_7_title: "Cerebro de IA para el Data Center",
        feature_7_desc: "Visión general de VDCIM: gemelo digital, monitoreo centralizado e IA",
        feature_7_detail: "Visión general de la plataforma VDCIM: gemelo digital 3D, monitoreo centralizado de operaciones, predicción y optimización con IA, con un ahorro del 5–20% de la potencia de refrigeración.",
        feature_8_title: "Refrigeración líquida",
        feature_8_desc: "Simulación 3D de refrigeración líquida para Data Centers",
        feature_8_detail: "Simulación 3D de la tecnología de refrigeración líquida: placas frías sobre los chips, dos circuitos de circulación, módulos de refrigeración y mecanismos de seguridad y redundancia.",
        feature_9_title: "Simulación de fallos de energía",
        feature_9_desc: "Simula escenarios de pérdida de energía en el diagrama unifilar",
        feature_9_detail: "Diagrama unifilar interactivo de la energía de TI que simula cada escenario de pérdida de red: UPS pasando a baterías, generadores asumiendo la carga y seguimiento de potencia por rama.",
        feature_11_title: "Alertas y gestión de incidentes",
        feature_11_desc: "Alertas visuales, reporte de fallos y gestión de mantenimiento",
        feature_11_detail: "Alertas visuales y monitoreo inteligente de alarmas por severidad, con reporte de fallos y gestión de mantenimiento eficientes, además de gestión de activos y seguimiento del PUE.",
        demo_badge: "Ver demo",
        
        // Technology
        tech_title: "Tecnología Central",
        tech_subtitle: "Arquitectura Tecnológica Revolucionaria",
        tech_1_title: "Alta Disponibilidad",
        tech_1_item_1: "Arquitectura de clúster flexible, escalable para DCs grandes",
        tech_1_item_2: "Implementación en nube privada con DC principal y de respaldo",
        tech_1_item_3: "Soporte multiprotocolo (SNMP, Modbus, BACnet)",
        tech_1_item_4: "Respaldo automático y recuperación rápida",
        tech_2_title: "Seguridad Multicapa",
        tech_2_item_1: "Zonas de red independientes (App, DMZ, LAB)",
        tech_2_item_2: "Seguridad multicapa con firewall industrial, IDS/IPS, UTM",
        tech_2_item_3: "Comunicación cifrada SSL/TLS, autenticación multifactor",
        tech_2_item_4: "Cumplimiento con estándares ISO/IEC 27001",
        tech_3_title: "AI y Gemelo Digital",
        tech_3_item_1: "Gemelo digital 3D a escala 1:1 de toda la sala de máquinas",
        tech_3_item_2: "Predicción de incidentes y optimización de energía con IA",
        tech_3_item_3: "Machine Learning para análisis de tendencias",
        tech_3_item_4: "Automatización inteligente de operaciones",
        
        // Benefits
        benefits_title: "Ventajas Competitivas",
        benefits_subtitle: "Valor Superior para los Clientes",
        benefit_1_title: "Costo Competitivo",
        benefit_1_desc: "Reducir costos de inversión en comparación con proveedores internacionales",
        benefit_2_title: "Ahorro de Tiempo",
        benefit_2_desc: "Reducir tiempo de implementación",
        benefit_3_title: "DC Verde",
        benefit_3_desc: "Optimización de energía, reducción de emisiones de carbono",
        benefit_4_title: "Soporte 24/7",
        benefit_4_desc: "Equipo técnico profesional, listo para apoyar",
        benefit_5_title: "Solución de Extremo a Extremo",
        benefit_5_desc: "Diseño, implementación, seguridad y operaciones integrales",
        benefit_6_title: "Plataforma Independiente & Flexible",
        benefit_6_desc: "Plataforma Independiente & Flexible — control total de configuración y operaciones, fácil personalización sin dependencia de proveedores.",

        // Projects
        projects_title: "Proyectos Implementados",
        projects_subtitle: "11 Centros de Datos con Estándares Internacionales Tier III",
        project_hla_title: "Hoa Lac DC",
        project_hla_desc: "2400 racks",
        project_hl1_title: "Hoa Lac DC",
        project_hl1_desc: "Sala de Control",
        project_hl2_title: "Hoa Lac DC",
        project_hl2_desc: "Sala de Control",
        project_nth_title: "Nguyen Thanh Han DC",
        project_nth_desc: "265 racks",
        project_tp_title: "Tan Phu Trung DC",
        project_tp_desc: "10k racks",
        project_hkh2_title: "Hoa Khanh 2 DC",
        project_hkh2_desc: "1000 racks - Operación prevista 2027",
        project_hkh2_landscape_title: "Hoa Khanh 2 DC",
        project_hkh2_landscape_desc: "Vista panorámica",
        
        // Contact
        contact_title: "Contáctenos",
        contact_subtitle: "Para consultas detalladas sobre la solución VDCIM",
        contact_info_title: "Información de Contacto",
        contact_phone: "Teléfono",
        form_name: "Nombre Completo *",
        form_email: "Correo Electrónico *",
        form_phone: "Número de Teléfono *",
        form_company: "Empresa",
        form_message: "Mensaje *",
        form_submit: "Enviar",
        qr_scan: "Escanea el código QR para contacto rápido",
        
        // Footer
        footer_desc: "VDCIM - Plataforma Nacional de Gestión de Infraestructura Digital<br>Hecho en Vietnam - Liderado por Viettel",
        footer_product: "Producto",
        footer_company: "Empresa",
        footer_connect: "Conectar",
        footer_copyright: "&copy; 2026 Viettel Networks"
    }
};

// Current language
let currentLang = 'vi';

// Language switching
function changeLanguage(lang) {
    currentLang = lang;
    
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang][key]) {
            element.innerHTML = translations[lang][key];
        }
    });
    
    // Update active language button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });
    
    // Save to localStorage
    localStorage.setItem('vdcim-language', lang);
}

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

function setMobileMenu(open) {
    if (!navMenu) return;
    navMenu.classList.toggle('active', open);
    if (hamburger) hamburger.setAttribute('aria-expanded', String(open));
}

if (hamburger) {
    hamburger.addEventListener('click', () => {
        setMobileMenu(!navMenu.classList.contains('active'));
    });
}

// Close mobile menu when clicking on a link (but not language selector)
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        setMobileMenu(false);
    });
});

// Close mobile menu when clicking outside (but not on language selector)
document.addEventListener('click', (e) => {
    if (navMenu && hamburger) {
        if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
            setMobileMenu(false);
        }
    }
});

// Escape closes the menu and returns focus to the menu button
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
        setMobileMenu(false);
        if (hamburger) hamburger.focus();
    }
});

// The fixed banner header shrinks to a strip once the page scrolls.
// Its compact height (same formula as --compact-h in styles.css) is exposed
// as --header-h, because every linked section is reached in the compact state.
const navbar = document.querySelector('.navbar');
const bannerFrame = document.querySelector('.banner-frame');
const COMPACT_AT = 40;

function headerHeight() {
    const width = bannerFrame ? bannerFrame.clientWidth : window.innerWidth;
    return Math.round(Math.min(92, Math.max(56, width * 0.07)));
}

function syncHeaderHeight() {
    document.documentElement.style.setProperty('--header-h', `${headerHeight()}px`);
}

function syncHeaderState() {
    if (navbar) navbar.classList.toggle('is-compact', window.pageYOffset > COMPACT_AT);
}

syncHeaderHeight();
syncHeaderState();
window.addEventListener('resize', syncHeaderHeight);
window.addEventListener('scroll', syncHeaderState, { passive: true });

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') {
            e.preventDefault();
            return;
        }
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const top = href === '#home'
                ? 0
                : target.getBoundingClientRect().top + window.pageYOffset - headerHeight();
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Observe feature cards
document.querySelectorAll('.feature-card, .benefit-card, .tech-item').forEach(card => {
    observer.observe(card);
});

// Form submission handler
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            company: document.getElementById('company').value,
            message: document.getElementById('message').value
        };
        
        // TODO: Replace with your actual Google Form URL
        // You need to create a Google Form and get its action URL
        const googleFormURL = 'https://docs.google.com/forms/d/e/1FAIpQLSdngCYGIa-ov6NrCSvvfcJKVgLDxxv7DyjtyNfSv2dfLtJTvg/formResponse';
        
        // Create form data for Google Forms
        // You'll need to inspect your Google Form to get the correct field IDs
        const googleFormData = new FormData();
        googleFormData.append('entry.1045056187', formData.name);
        googleFormData.append('entry.382837989', formData.email);
        googleFormData.append('entry.334798065', formData.phone);
        googleFormData.append('entry.1690711677', formData.company);
        googleFormData.append('entry.1445564356', formData.message);
        
        try {
            // Submit to Google Forms
            await fetch(googleFormURL, {
                method: 'POST',
                body: googleFormData,
                mode: 'no-cors'
            });
            
            // Show success message
            alert(currentLang === 'vi' ? 
                'Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất có thể.' :
                currentLang === 'en' ?
                'Thank you for contacting us! We will respond as soon as possible.' :
                '¡Gracias por contactarnos! Responderemos lo antes posible.'
            );
            
            // Reset form
            contactForm.reset();
        } catch (error) {
            console.error('Error submitting form:', error);
            alert(currentLang === 'vi' ? 
                'Đã có lỗi xảy ra. Vui lòng thử lại sau.' :
                currentLang === 'en' ?
                'An error occurred. Please try again later.' :
                'Ocurrió un error. Por favor, inténtelo de nuevo más tarde.'
            );
        }
    });
}

// Language selector dropdown
const langSelector = document.querySelector('.language-selector');
const langDropdownBtn = document.querySelector('.lang-dropdown-btn');
const langOptions = document.querySelectorAll('.lang-option');
const currentFlag = document.querySelector('.current-flag');

if (langDropdownBtn) {
    langDropdownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langSelector.classList.toggle('active');
    });
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!langSelector.contains(e.target)) {
        langSelector.classList.remove('active');
    }
});

// Language selector event listeners
langOptions.forEach(option => {
    option.addEventListener('click', (e) => {
        e.stopPropagation();
        const lang = option.getAttribute('data-lang');
        const flagSrc = option.querySelector('img').src;
        
        // Update current flag
        currentFlag.src = flagSrc;
        
        // Update active state
        langOptions.forEach(opt => opt.classList.remove('active'));
        option.classList.add('active');
        
        // Change language
        changeLanguage(lang);
        
        // Close dropdown
        langSelector.classList.remove('active');
    });
});

// Counter animation
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Trigger counter animation when stats are visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statItems = entry.target.querySelectorAll('.stat-item');
            statItems.forEach(item => {
                const statNumber = item.querySelector('.stat-number');
                const statValue = item.querySelector('.stat-value');
                
                if (statValue) {
                    // For numbers with K (10K, 7K, 60K)
                    const value = parseInt(statValue.textContent);
                    statValue.textContent = '0';
                    animateCounter(statValue, value);
                } else {
                    // For simple number (11)
                    const value = parseInt(statNumber.textContent);
                    if (value && !isNaN(value)) {
                        statNumber.textContent = '0';
                        animateCounter(statNumber, value);
                    }
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// Initialize language from localStorage or default to Vietnamese
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('vdcim-language') || 'vi';
    
    // Update flag and active state based on saved language
    const savedOption = document.querySelector(`.lang-option[data-lang="${savedLang}"]`);
    if (savedOption && currentFlag) {
        const flagSrc = savedOption.querySelector('img').src;
        currentFlag.src = flagSrc;
        
        langOptions.forEach(opt => opt.classList.remove('active'));
        savedOption.classList.add('active');
    }
    
    changeLanguage(savedLang);
});

// Demo clip dialog
// Effect adapted from the AN CƯ reference: the round feature icon travels to the
// centre of the screen, pulses while the clip is prepared, grows into a square and
// then expands into the full player dialog. Closing plays the same path in reverse,
// back into the icon of the clip that is currently showing.
function initDemoDialog() {
    const dialog = document.getElementById('demoDialog');
    if (!dialog) return;

    const surface = dialog.querySelector('.demo-surface');
    const video = document.getElementById('demoVideo');
    const preview = dialog.querySelector('.demo-preview');
    const previewIcon = preview ? preview.querySelector('i') : null;
    const loading = dialog.querySelector('.demo-loading');
    const titleEl = document.getElementById('demoTitle');
    const descEl = document.getElementById('demoDesc');
    const counterEl = document.getElementById('demoCounter');
    const thumbs = document.getElementById('demoThumbs');
    const closeBtn = dialog.querySelector('.demo-close');
    const prevBtn = dialog.querySelector('.demo-prev');
    const nextBtn = dialog.querySelector('.demo-next');
    const navbar = document.querySelector('.navbar');
    const cards = Array.from(document.querySelectorAll('.feature-card[data-video], .feature-card[data-drive]'));
    const frame = document.getElementById('demoFrame');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!surface || !video || !preview || !cards.length) return;

    let current = 0;
    let sourceCard = null;
    let animations = [];
    let run = 0;
    let closing = false;
    let lastFocus = null;

    const pad = n => String(n).padStart(2, '0');
    const iconOf = card => card.querySelector('.feature-icon');
    const iconClassOf = card => {
        const icon = card.querySelector('.feature-icon i');
        return icon ? icon.className : 'fas fa-play';
    };
    const titleOf = card => {
        const heading = card.querySelector('h3');
        return heading ? heading.textContent.trim() : '';
    };
    const detailOf = card => {
        const detail = card.querySelector('.feature-tooltip') || card.querySelector('p');
        return detail ? detail.textContent.trim() : '';
    };
    const playVideo = () => {
        if (video.hidden) return; // Drive clips play inside their own embedded player
        const attempt = video.play();
        if (attempt && typeof attempt.catch === 'function') attempt.catch(() => {});
    };

    // One button per clip, like the room thumbnails in the reference gallery.
    thumbs.replaceChildren(...cards.map((card, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.innerHTML = '<span class="demo-thumb-icon"><i aria-hidden="true"></i></span><span class="demo-thumb-label"></span>';
        button.querySelector('i').className = iconClassOf(card);
        button.addEventListener('click', () => showClip(index, true));
        return button;
    }));

    // Titles are read from the cards each time, so the active language is used.
    function showClip(index, autoplay) {
        current = (index + cards.length) % cards.length;
        const card = cards[current];
        titleEl.textContent = titleOf(card);
        descEl.textContent = detailOf(card);
        counterEl.textContent = pad(current + 1) + ' / ' + pad(cards.length);
        Array.from(thumbs.children).forEach((button, i) => {
            const label = titleOf(cards[i]);
            button.querySelector('.demo-thumb-label').textContent = label;
            button.setAttribute('aria-label', label);
            button.setAttribute('aria-pressed', String(i === current));
        });
        const driveId = card.getAttribute('data-drive');
        if (driveId && frame) {
            // Clip hosted on Google Drive: use Drive's embedded player (direct mp4 links are not reliable).
            video.pause();
            video.removeAttribute('src');
            video.load();
            video.hidden = true;
            frame.hidden = false;
            const url = 'https://drive.google.com/file/d/' + encodeURIComponent(driveId) + '/preview';
            if (frame.getAttribute('src') !== url) frame.src = url;
        } else {
            if (frame) {
                frame.hidden = true;
                frame.removeAttribute('src');
            }
            video.hidden = false;
            video.preload = 'auto';
            video.src = encodeURI(card.getAttribute('data-video'));
            if (autoplay) playVideo();
        }
    }

    function originOf(card) {
        const rect = iconOf(card).getBoundingClientRect();
        const headerEdge = navbar ? Math.max(0, navbar.getBoundingClientRect().bottom) : 0;
        return {
            width: rect.width,
            height: rect.height,
            headerEdge,
            shape: { left: rect.left + 'px', top: rect.top + 'px', width: rect.width + 'px', height: rect.height + 'px', borderRadius: '50%' }
        };
    }

    // Keyframes: icon -> centre of screen -> pause -> square -> final dialog rectangle.
    function morphFrames(origin, target, radius, { arrival = 0.4, departure = 0.5, squared = 0.66 } = {}) {
        const center = { ...origin.shape, left: (window.innerWidth - origin.width) / 2 + 'px', top: (window.innerHeight - origin.height) / 2 + 'px' };
        const squareSize = Math.min(target.width, target.height);
        const square = { left: (window.innerWidth - squareSize) / 2 + 'px', top: (window.innerHeight - squareSize) / 2 + 'px', width: squareSize + 'px', height: squareSize + 'px', borderRadius: radius };
        const growDistance = Math.max(0, squareSize - origin.width);
        const expandDistance = Math.max(1, Math.max(target.width, target.height) - squareSize);
        // Match the expansion speed at the square checkpoint so there is no visible pause.
        const joinSlope = Math.min(3, growDistance * (1 - squared) * 0.65 / (expandDistance * (squared - departure)));
        return [
            { ...origin.shape, offset: 0, easing: 'cubic-bezier(.22,1,.36,1)' },
            { ...center, offset: arrival },
            { ...center, offset: departure, easing: 'cubic-bezier(.3,0,.65,.7725)' },
            { ...square, offset: squared, easing: 'cubic-bezier(.25,' + (joinSlope * 0.25) + ',.4,1)' },
            { left: target.left + 'px', top: target.top + 'px', width: target.width + 'px', height: target.height + 'px', borderRadius: radius, offset: 1 }
        ];
    }

    // The traveller starts behind the fixed navbar, then is revealed once it leaves it.
    function clipFrames(origin, endClip = 'inset(0px)', arrival = 0.4, departure = 0.5) {
        const covered = 'inset(' + origin.headerEdge + 'px 0px 0px 0px)';
        return [
            { clipPath: covered, offset: 0 },
            { clipPath: covered, offset: arrival },
            { clipPath: 'inset(0px)', offset: departure },
            { clipPath: endClip, offset: 1 }
        ];
    }

    function finishMorph(restoreSource = false) {
        ++run;
        animations.forEach(animation => animation.cancel());
        animations = [];
        dialog.classList.remove('is-morphing', 'is-opening', 'is-closing');
        dialog.style.removeProperty('--morph-width');
        dialog.style.removeProperty('--morph-circle');
        dialog.setAttribute('aria-busy', 'false');
        closing = false;
        if ((restoreSource || !dialog.open) && sourceCard) iconOf(sourceCard).classList.remove('is-morph-source');
    }

    async function openDemo(card) {
        if (dialog.open) return;
        lastFocus = document.activeElement;
        sourceCard = card;
        showClip(cards.indexOf(card), false);
        if (previewIcon) previewIcon.className = iconClassOf(card);
        const origin = originOf(card);
        dialog.showModal();
        surface.scrollTop = 0;
        if (reducedMotion.matches) {
            closeBtn.focus({ preventScroll: true });
            playVideo();
            return;
        }
        const target = surface.getBoundingClientRect();
        const radius = getComputedStyle(surface).borderRadius;
        const myRun = ++run;
        const duration = 1800;
        const arrival = 450 / duration;
        const departure = 1050 / duration;
        const squared = 1400 / duration;
        dialog.style.setProperty('--morph-width', target.width + 'px');
        dialog.style.setProperty('--morph-circle', origin.width + 'px');
        dialog.classList.add('is-morphing', 'is-opening');
        iconOf(card).classList.add('is-morph-source');
        dialog.setAttribute('aria-busy', 'true');
        dialog.focus({ preventScroll: true });
        animations = [
            surface.animate(morphFrames(origin, target, radius, { arrival, departure, squared }), { duration, fill: 'both' }),
            dialog.animate(clipFrames(origin, 'inset(0px)', arrival, departure), { duration, fill: 'both' }),
            loading.animate([
                { opacity: 0, visibility: 'hidden' },
                { opacity: 1, visibility: 'visible', offset: 0.12 },
                { opacity: 1, visibility: 'visible', offset: 0.85 },
                { opacity: 0, visibility: 'hidden' }
            ], { duration: 700, delay: arrival * duration, fill: 'both', easing: 'ease' }),
            preview.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, delay: departure * duration, fill: 'both', easing: 'ease' })
        ];
        dialog.querySelectorAll('.demo-layout, .demo-close').forEach(el => {
            animations.push(el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 280, delay: duration - 300, fill: 'both', easing: 'ease-out' }));
        });
        await Promise.allSettled(animations.map(animation => animation.finished));
        if (myRun !== run || !dialog.open) return;
        finishMorph();
        closeBtn.focus({ preventScroll: true });
        playVideo();
    }

    async function closeDemo() {
        if (!dialog.open || closing) return;
        video.pause();
        if (reducedMotion.matches) {
            dialog.close();
            return;
        }
        // Return into the icon of the clip being watched, not necessarily the one that opened it.
        const card = cards[current];
        if (sourceCard && sourceCard !== card) iconOf(sourceCard).classList.remove('is-morph-source');
        sourceCard = card;
        iconOf(card).classList.add('is-morph-source');
        if (previewIcon) previewIcon.className = iconClassOf(card);

        const currentRect = surface.getBoundingClientRect();
        const radius = getComputedStyle(surface).borderRadius;
        const currentClip = getComputedStyle(dialog).clipPath;
        const endClip = currentClip === 'none' ? 'inset(0px)' : currentClip;
        const contents = Array.from(dialog.querySelectorAll('.demo-layout, .demo-close'));
        const opacities = contents.map(el => getComputedStyle(el).opacity);
        const previewOpacity = dialog.classList.contains('is-morphing') ? getComputedStyle(preview).opacity : '0';
        const layoutWidth = dialog.style.getPropertyValue('--morph-width') || currentRect.width + 'px';
        const origin = originOf(card);

        finishMorph();
        closing = true;
        const myRun = ++run;
        const duration = 1200;
        dialog.style.setProperty('--morph-width', layoutWidth);
        dialog.classList.add('is-morphing', 'is-closing');
        dialog.setAttribute('aria-busy', 'true');
        dialog.focus({ preventScroll: true });
        animations = [
            surface.animate(morphFrames(origin, currentRect, radius), { duration, direction: 'reverse', fill: 'both' }),
            dialog.animate(clipFrames(origin, endClip), { duration, direction: 'reverse', fill: 'both' })
        ];
        contents.forEach((el, i) => animations.push(el.animate([{ opacity: opacities[i] }, { opacity: 0 }], { duration: 260, easing: 'ease', fill: 'both' })));
        animations.push(preview.animate([{ opacity: previewOpacity }, { opacity: 1 }], { duration: 220, delay: Number(previewOpacity) > 0 ? 0 : 380, easing: 'ease', fill: 'both' }));
        await Promise.allSettled(animations.map(animation => animation.finished));
        if (myRun !== run || !dialog.open) return;
        dialog.close();
    }

    dialog.addEventListener('close', () => {
        finishMorph(true);
        video.pause();
        video.removeAttribute('src');
        video.load();
        if (frame) frame.removeAttribute('src');
        if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus({ preventScroll: true });
    });

    // Escape: run the animated close instead of the instant default.
    dialog.addEventListener('cancel', event => {
        event.preventDefault();
        closeDemo();
    });

    // Clicking the blurred backdrop (the dialog itself, outside the surface) closes it.
    dialog.addEventListener('click', event => {
        if (event.target === dialog) closeDemo();
    });

    dialog.addEventListener('keydown', event => {
        if (dialog.classList.contains('is-morphing') || event.target === video) return;
        if (event.key === 'ArrowLeft') { event.preventDefault(); showClip(current - 1, true); }
        if (event.key === 'ArrowRight') { event.preventDefault(); showClip(current + 1, true); }
    });

    closeBtn.addEventListener('click', closeDemo);
    prevBtn.addEventListener('click', () => showClip(current - 1, true));
    nextBtn.addEventListener('click', () => showClip(current + 1, true));

    cards.forEach(card => {
        card.addEventListener('click', event => {
            event.preventDefault();
            openDemo(card);
        });
        card.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openDemo(card);
            }
        });
    });

    window.addEventListener('resize', () => {
        if (!dialog.classList.contains('is-morphing')) return;
        if (closing) dialog.close();
        else finishMorph();
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDemoDialog);
} else {
    initDemoDialog();
}

// Projects Slider Functionality
function initProjectsSlider() {
    const slider = document.querySelector('.projects-slider');
    const slides = document.querySelectorAll('.project-slide');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    const dotsContainer = document.querySelector('.slider-dots');
    
    if (!slider || slides.length === 0) return;
    
    let currentIndex = 0;
    const slidesPerView = window.innerWidth > 768 ? (window.innerWidth > 1024 ? 3 : 2) : 1;
    const totalSlides = slides.length;
    const maxIndex = Math.max(0, totalSlides - slidesPerView);
    
    // Create dots
    for (let i = 0; i <= maxIndex; i++) {
        const dot = document.createElement('button');
        dot.classList.add('slider-dot');
        if (i === 0) dot.classList.add('active');
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }
    
    const dots = document.querySelectorAll('.slider-dot');
    
    function updateSlider() {
        const slideWidth = slides[0].offsetWidth;
        const gap = 30;
        const scrollPosition = currentIndex * (slideWidth + gap);
        
        slider.scrollTo({
            left: scrollPosition,
            behavior: 'smooth'
        });
        
        // Update dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
        
        // Update button states
        prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
        prevBtn.style.pointerEvents = currentIndex === 0 ? 'none' : 'auto';
        nextBtn.style.opacity = currentIndex >= maxIndex ? '0.5' : '1';
        nextBtn.style.pointerEvents = currentIndex >= maxIndex ? 'none' : 'auto';
    }
    
    function goToSlide(index) {
        currentIndex = Math.max(0, Math.min(index, maxIndex));
        updateSlider();
    }
    
    function nextSlide() {
        if (currentIndex < maxIndex) {
            currentIndex++;
            updateSlider();
        }
    }
    
    function prevSlide() {
        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
        }
    }
    
    // Event listeners
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    
    // Touch/Swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    
    slider.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    slider.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        if (touchEndX < touchStartX - 50) {
            nextSlide();
        }
        if (touchEndX > touchStartX + 50) {
            prevSlide();
        }
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') prevSlide();
        if (e.key === 'ArrowRight') nextSlide();
    });
    
    // Initialize
    updateSlider();
    
    // Update on resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            location.reload(); // Reload to recalculate slides per view
        }, 500);
    });
}

// Initialize projects slider when DOM is ready
document.addEventListener('DOMContentLoaded', initProjectsSlider);

// Video loading optimization
const demoVideo = document.querySelector('.demo-video');
if (demoVideo) {
    // Preload metadata for faster loading
    demoVideo.preload = 'metadata';
}

