import {
  GradeInfo,
  QuizUnit,
  SubjectId,
  SubjectInfo,
  TermId,
  TermInfo,
} from '../types/quiz';

export const GRADES: GradeInfo[] = [
  {
    id: 'lop-7',
    name: 'Lớp 7',
    shortLabel: 'LỚP 7',
    ageRange: '12–13 tuổi',
    description:
      'Hệ thống đề ôn tập cho học sinh Lớp 7 với các dạng câu hỏi trắc nghiệm, đúng/sai và tự luận.',
  },
  {
    id: 'lop-9',
    name: 'Lớp 9',
    shortLabel: 'LỚP 9',
    ageRange: '14–15 tuổi',
    description:
      'Kho đề ôn luyện trọng tâm dành cho học sinh Lớp 9 giúp củng cố kiến thức nền tảng và rèn kỹ năng làm bài.',
  },
];

/**
 * Thư viện gợi ý giao diện mặc định cho các môn học quen thuộc.
 * Khi thêm môn mới vào thư mục JSON (ví dụ: gdcd, ngu-van, toan...),
 * các thuộc tính có thể khai báo trực tiếp trong tệp JSON hoặc dùng gợi ý tại đây.
 */
export const SUBJECT_PRESETS: Record<
  SubjectId,
  Omit<SubjectInfo, 'id' | 'gradeId'>
> = {
  'tin-hoc': {
    name: 'Tin học',
    shortDescription: 'Tư duy máy tính, xử lý thông tin, bảng tính và an toàn số.',
    accentColor: 'cobalt',
    imageUrl: '/src/assets/images/subject_informatics_1796829846257.jpg',
    imageAlt: 'Minh họa môn Tin học với máy tính xách tay, vi mạch và mạng kết nối',
    order: 1,
  },
  'cong-nghe': {
    name: 'Công nghệ',
    shortDescription: 'Thiết kế kỹ thuật, mạch điện, cơ khí và ứng dụng đời sống.',
    accentColor: 'amber',
    imageUrl: '/src/assets/images/subject_technology_1796829845038.jpg',
    imageAlt: 'Minh họa môn Công nghệ với bánh răng, mạch điện và pin mặt trời',
    order: 2,
  },
  'khoa-hoc-tu-nhien': {
    name: 'Khoa học tự nhiên',
    shortDescription: 'Tổng hợp kiến thức Vật lí, Hóa học và Sinh học trung học cơ sở.',
    accentColor: 'emerald',
    imageUrl: '/src/assets/images/subject_science_1796829847078.jpg',
    imageAlt: 'Minh họa môn Khoa học tự nhiên với kính hiển vi, ống nghiệm và cấu trúc tế bào',
    order: 3,
  },
  'lich-su-dia-li': {
    name: 'Lịch sử và Địa lí',
    shortDescription: 'Dòng chảy lịch sử dân tộc, thế giới và không gian địa lí tự nhiên.',
    accentColor: 'terracotta',
    imageUrl: '/src/assets/images/subject_history_geo_1796829847201.jpg',
    imageAlt: 'Minh họa môn Lịch sử và Địa lí với địa bàn, bản đồ địa hình và quả địa cầu',
    order: 4,
  },
  gdcd: {
    name: 'Giáo dục công dân',
    shortDescription: 'Kỹ năng sống, giá trị đạo đức, pháp luật và trách nhiệm công dân.',
    accentColor: 'violet',
    order: 5,
  },
  'ngu-van': {
    name: 'Ngữ văn',
    shortDescription: 'Đọc hiểu văn bản, thực hành tiếng Việt và rèn kỹ năng viết.',
    accentColor: 'rose',
    order: 6,
  },
};

export const TERM_PRESETS: Record<TermId, TermInfo> = {
  'giua-hk1': {
    id: 'giua-hk1',
    name: 'Ôn tập giữa học kỳ I',
    shortName: 'Giữa HK I',
    order: 1,
  },
  'cuoi-hk1': {
    id: 'cuoi-hk1',
    name: 'Ôn tập cuối học kỳ I',
    shortName: 'Cuối HK I',
    order: 2,
  },
  'giua-hk2': {
    id: 'giua-hk2',
    name: 'Ôn tập giữa học kỳ II',
    shortName: 'Giữa HK II',
    order: 3,
  },
  'cuoi-hk2': {
    id: 'cuoi-hk2',
    name: 'Ôn tập cuối học kỳ II',
    shortName: 'Cuối HK II',
    order: 4,
  },
};

export type TermAccessStatus = 'ENABLED' | 'LOCKED';

/**
 * Cấu hình trạng thái mở/khóa theo từng học kỳ cho toàn bộ website.
 * Để mở lại một học kỳ khác trong tương lai, chỉ cần đổi 'LOCKED' thành 'ENABLED'.
 */
export const TERM_STATUS_CONFIG: Record<TermId, TermAccessStatus> = {
  'giua-hk1': 'LOCKED',
  'cuoi-hk1': 'ENABLED',
  'giua-hk2': 'LOCKED',
  'cuoi-hk2': 'LOCKED',
};

export const ALLOW_SAMPLE_PACKS = false;

export function isTermEnabled(termId: TermId): boolean {
  return TERM_STATUS_CONFIG[termId] === 'ENABLED';
}

export function isUnitAvailableToStudent(
  unit: Pick<QuizUnit, 'termId' | 'isSamplePack' | 'questions'>
): boolean {
  return Boolean(
    isTermEnabled(unit.termId) &&
      (ALLOW_SAMPLE_PACKS || !unit.isSamplePack) &&
      Array.isArray(unit.questions) &&
      unit.questions.length > 0
  );
}

export const HERO_IMAGE_URL = '/src/assets/images/hero_knowledge_garden_1796829845698.jpg';

export function getGradeById(gradeId: string): GradeInfo | undefined {
  return GRADES.find((g) => g.id === gradeId);
}

export function getTermPreset(
  termId: TermId,
  customName?: string,
  customOrder?: number
): TermInfo {
  const preset = TERM_PRESETS[termId];
  if (preset) {
    return {
      ...preset,
      name: customName ?? preset.name,
      order: customOrder ?? preset.order,
    };
  }
  return {
    id: termId,
    name: customName ?? termId,
    shortName: customName ?? termId,
    order: customOrder ?? 99,
  };
}
