export interface Project {
  slug: string;
  title: string;
  titleEn?: string;
  description: string;
  descriptionEn?: string;
  longDescription: string;
  longDescriptionEn?: string;
  image: string;
  tags: string[];
  github: string;
  link: string;
  delay: number;
}

export const projects: Project[] = [
  {
    slug: "gigi-alegria",
    title: "Gigi Alegria - Stylist Portfolio",
    titleEn: "Gigi Alegria - Stylist Portfolio",
    description: "Modern tipografi ve kusursuz yatay kaydırma (horizontal scroll) deneyimi sunan estetik portfolyo sitesi.",
    descriptionEn: "Aesthetic portfolio site offering modern typography and a seamless horizontal scroll experience.",
    longDescription: "Gigi Alegria için hazırlanan bu portfolyo sitesi, modern web tasarım trendlerini yansıtmaktadır. Yatay kaydırma özellikleri, pürüzsüz animasyonlar ve dikkat çekici tipografi kullanımı ile ziyaretçilere eşsiz bir kullanıcı deneyimi sunar. Next.js ve Framer Motion kullanılarak yüksek performanslı ve etkileşimli bir yapı kurulmuştur.",
    longDescriptionEn: "This portfolio site, prepared for Gigi Alegria, reflects modern web design trends. It offers an exceptional user experience with horizontal scrolling features, smooth animations, and striking typography. A high-performance and interactive structure was built using Next.js and Framer Motion.",
    image: "/images/gigialegria.png", 
    tags: ["Horızontal Scroll", "Framer Motıon", "Typography", "Next.js"],
    github: "https://github.com/hayrunnisaylt", 
    link: "https://www.gigialegria.com/",
    delay: 0.1 
  },
  {
    slug: "ai-co-pilot",
    title: "AI Co-Pilot (Diyetisyen Asistanı)",
    titleEn: "AI Co-Pilot (Dietitian Assistant)",
    description: "Diyetisyenler için geliştirilmiş, öğün analizi ve danışman takibi yapan AI destekli mezuniyet projesi asistanı.",
    descriptionEn: "AI-supported graduation project assistant developed for dietitians, performing meal analysis and client tracking.",
    longDescription: "Diyetisyenlerin iş yükünü hafifletmek ve hasta takibini daha verimli hale getirmek için tasarlanmış yapay zeka destekli bir platformdur. Hastaların öğün fotoğraflarını analiz ederek kalori ve besin değerlerini tahmin eder, yapay zeka entegrasyonu sayesinde kişiselleştirilmiş geri bildirimler sunar.",
    longDescriptionEn: "An AI-powered platform designed to lighten the workload of dietitians and make patient tracking more efficient. It estimates calories and nutritional values by analyzing patients' meal photos, and provides personalized feedback through AI integration.",
    image: "/images/diyetisyen.png",
    tags: ["Next.js", "OpenAI", "Taılwınd"],
    github: "https://github.com/hayrunnisaylt/AI-Co-Pilot-Diyetisyen-Asistan-",
    link: "#",
    delay: 0.3
  },
  {
    slug: "gemma-7b-rag-chatbot",
    title: "Gemma 7B RAG Chatbot",
    titleEn: "Gemma 7B RAG Chatbot",
    description: "Kurum içi verilerle çalışan, yüksek doğruluk oranına sahip on-premise RAG tabanlı akıllı asistan.",
    descriptionEn: "On-premise RAG-based smart assistant with high accuracy, working with internal corporate data.",
    longDescription: "Büyük dil modeli Gemma 7B kullanılarak geliştirilmiş, kurumların kendi verileri üzerinde çalışan güvenli bir sohbet robotudur. Retrieval-Augmented Generation (RAG) yaklaşımıyla kurum içi belgelerden doğru ve güncel bilgiler çekerek kullanıcılara yanıt üretir. Python ve LangChain kullanılarak on-premise (kurum içi) sunucularda çalışacak şekilde tasarlanmıştır.",
    longDescriptionEn: "A secure chatbot working on institutions' own data, developed using the large language model Gemma 7B. Using the Retrieval-Augmented Generation (RAG) approach, it generates answers for users by pulling accurate and up-to-date information from internal documents. Designed to run on on-premise servers using Python and LangChain.",
    image: "/images/asistan.png",
    tags: ["Python", "Gemma 7B", "LangChaın"],
    github: "https://github.com/hayrunnisaylt/Gemma-7B-RAG-Chatbot",
    link: "#",
    delay: 0.5
  },
  {
    slug: "vet-link",
    title: "Vet-Link: Ortak Randevu Sistemi",
    titleEn: "Vet-Link: Joint Appointment System",
    description: "Farklı veteriner kliniklerini tek bir platformda toplayan, evcil hayvan sahiplerinin konuma göre randevu alabildiği kapsamlı SaaS çözümü.",
    descriptionEn: "A comprehensive SaaS solution that gathers different veterinary clinics on a single platform, allowing pet owners to book appointments based on location.",
    longDescription: "Evcil hayvan sahiplerinin kendilerine en yakın ve en uygun veteriner kliniklerini bulup randevu almalarını sağlayan merkezi bir platform. Veteriner klinikleri için de randevu takibi, hasta kayıtları ve analizleri sunan kapsamlı bir SaaS uygulamasıdır. Laravel ve MySQL kullanılarak ölçeklenebilir bir yapıda geliştirilmiştir.",
    longDescriptionEn: "A centralized platform that allows pet owners to find and book appointments at the nearest and most suitable veterinary clinics. It is also a comprehensive SaaS application offering appointment tracking, patient records, and analysis for veterinary clinics. Developed in a scalable structure using Laravel and MySQL.",
    image: "/images/veteriner.png", 
    tags: ["Full-Stack", "Laravel", "MySQL", "SaaS"],
    github: "https://github.com/hayrunnisaylt/Veterinarian-Appointment-System",
    link: "#",
    delay: 0.9
  },
  {
    slug: "retina-optic-disc",
    title: "Sağlıklı ve Sağlıksız Retina Optik Disk Görüntüsünün Tanınması",
    titleEn: "Recognition of Healthy and Unhealthy Retinal Optic Disc Images",
    description: "Retina optik disk görüntüsüne bakarak optik diskin sağlıklı olup olmadığını belirleyen sağlık projesi.",
    descriptionEn: "A health project that determines whether the optic disc is healthy by looking at the retinal optic disc image.",
    longDescription: "Göz dibi görüntülerindeki retina optik diskini analiz ederek glokom ve diğer göz hastalıklarının erken teşhisine yardımcı olan derin öğrenme projesi. Görüntü işleme teknikleri ve sınıflandırma algoritmaları kullanılarak, sağlıklı ve sağlıksız optik diskleri yüksek doğruluk oranıyla birbirinden ayırır.",
    longDescriptionEn: "A deep learning project that helps early diagnosis of glaucoma and other eye diseases by analyzing the retinal optic disc in fundus images. Using image processing techniques and classification algorithms, it distinguishes between healthy and unhealthy optic discs with high accuracy.",
    image: "/images/optic.png", 
    tags: ["DeepLearnıng", "Görüntü İşleme", "Python", "Classıfıcatıon"],
    github: "https://github.com/hayrunnisaylt/DeepLearning-Recognition-of-Healthy-and-Unhealthy-Retinal-Optic-Disc-Image",
    link: "#",
    delay: 0.9
  }
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(project => project.slug === slug);
}
