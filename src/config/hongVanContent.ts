/**
 * CẤU HÌNH NỘI DUNG CÁ NHÂN HÓA CHO HỒNG VÂN (26 TUỔI)
 * ----------------------------------------------------
 * Chủ đề: Hoa dịu dàng · Đồi núi mờ sương bình yên · Trường học & Học sinh
 * Anh có thể thay ảnh thật vào `public/photos/` và sửa câu chữ trực tiếp tại đây.
 */

export interface MemoryPhoto {
  id: string;
  url: string;
  caption: string;
  subcaption: string;
  dateLabel: string;
}

export interface FlashcardItem {
  id: string;
  word: string;
  phonetic: string;
  partOfSpeech: string;
  meaningForHer: string;
  note: string;
}

export interface WishItem {
  id: string;
  tag: 'Hoa & Bình yên' | 'Đồi núi mây mờ' | 'Trường học & Học trò';
  englishLine: string;
  text: string;
}

export interface CakeFlavor {
  id: string;
  name: string;
  englishName: string;
  description: string;
  baseColor: string;
  icingColor: string;
  accentColor: string;
  spongeColor: string;
  fillingColor: string;
  previewGradient: string;
}

export const HONG_VAN_CONFIG = {
  recipientName: 'Hồng Vân',
  age: 26,
  senderLabel: 'Chồng của em',
  englishSubtitle: 'Flowers, misty hills & little classrooms · 26',

  splash: {
    eyebrow: 'FOR HỒNG VÂN · 26',
    title: 'Một góc nhỏ bình yên dành riêng cho em',
    subtitle: 'Có chút hương hoa, chút mây trời bình yên và sự dịu dàng tuổi 26',
    buttonLabel: 'Chạm nhẹ để mở quà',
  },

  intro: {
    skipLabel: 'Bỏ qua phần mở đầu',
    stage1: {
      eyebrow: 'CHAPTER 26',
      lines: [
        'Hồng Vân — cái tên dịu như một áng mây hồng lững lờ qua triền núi mờ sương buổi sớm.',
        'Cảm ơn em đã bước sang tuổi 26 thật bình yên, mang theo tình yêu với những bông hoa nhỏ và nụ cười của học trò mỗi ngày.',
      ],
      highlights: ['Hồng Vân', 'triền núi mờ sương', 'tuổi 26'],
    },
    stage2: {
      contactName: 'Anh',
      contactStatus: 'Luôn ở đây với em',
      messages: [
        {
          id: 1,
          from: 'husband' as const,
          text: 'Vợ ơi, hôm nay trên lớp các bé có ngoan và nghe lời cô không?',
          time: '20:26',
        },
        {
          id: 2,
          from: 'husband' as const,
          text: 'Anh biết em thích sự đơn giản, thích hoa, thích ngắm núi đồi yên tĩnh… nên anh làm góc nhỏ này chỉ để chúc mừng tuổi 26 của em.',
          time: '20:26',
        },
        {
          id: 3,
          from: 'husband' as const,
          text: 'Đọc thật chậm nhé, không cần vội đâu 🤍',
          time: '20:27',
        },
      ],
    },
    stage3: {
      eyebrow: 'HAPPY 26TH BIRTHDAY',
      words: ['Chúc', 'mừng', 'sinh', 'nhật', 'tuổi', '26,', 'Hồng', 'Vân', 'của', 'anh.'],
      accentWords: ['26,', 'Hồng', 'Vân'],
      subline: 'Like soft flowers blooming quietly on a misty mountain morning.',
    },
  },

  hero: {
    badge: 'Dành riêng cho cô giáo nhỏ của anh',
    titleTop: 'HAPPY 26TH BIRTHDAY',
    nameDisplay: 'Hồng Vân',
    poeticLine:
      'Mong tuổi 26 của em luôn nhẹ như mây trời buổi sớm, thơm dịu như nhành hoa em thích và ấm áp như tiếng cười sân trường mỗi ngày.',
    easterEggHint: 'Chạm nhẹ vào đám mây hồng trên kia 5 lần nhé',
    easterEggSecret:
      'Anh thương em nhiều hơn những gì anh hay nói thành lời. Chỉ cần em bình yên, có hoa tươi trên bàn và ngủ ngon sau mỗi buổi đi dạy là anh thấy đủ rồi.',
  },

  memories: {
    eyebrow: 'FLOWERS, MISTY HILLS & CLASSROOMS',
    title: 'Những Điều Nhỏ Bé Em Yêu',
    subtitle: 'Hoa dịu dàng, mây trời núi non bình yên và những ngày đứng lớp ấm áp cùng học trò.',
    photos: [
      {
        id: 'm1',
        url: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=80',
        caption: 'Những bông hoa dịu dàng làm sáng cả một góc nhỏ',
        subcaption: 'Soft blossoms that feel just like your gentle heart.',
        dateLabel: 'Sắc hoa 01',
      },
      {
        id: 'm2',
        url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
        caption: 'Núi đồi mờ sương sớm — nơi lòng em luôn thấy nhẹ',
        subcaption: 'Misty hills where time slows down.',
        dateLabel: 'Bình yên 02',
      },
      {
        id: 'm3',
        url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=80',
        caption: 'Góc trường học nhỏ và những trang vở tiếng Anh đầu đời',
        subcaption: 'Little classrooms filled with patience and bright eyes.',
        dateLabel: 'Trường học 03',
      },
      {
        id: 'm4',
        url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80',
        caption: 'Mây vờn qua triền núi — bình yên không cần lời nói',
        subcaption: 'Mountain peaks and quiet rose clouds.',
        dateLabel: 'Mây trời 04',
      },
      {
        id: 'm5',
        url: 'https://images.unsplash.com/photo-1455659817273-f96807779a8a?auto=format&fit=crop&w=1000&q=80',
        caption: 'Một nhánh hoa nhỏ trên bàn sau giờ soạn giáo án',
        subcaption: 'A quiet bloom waiting at the end of a school day.',
        dateLabel: 'Sắc hoa 05',
      },
      {
        id: 'm6',
        url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80',
        caption: 'Hoàng hôn dịu trên đỉnh đồi — chào tuổi 26 của Hồng Vân',
        subcaption: 'Welcome to 26, my rose cloud.',
        dateLabel: 'Tuổi 26 · 06',
      },
    ] as MemoryPhoto[],
  },

  littleStars: {
    eyebrow: 'GOLD STARS FOR TEACHER',
    title: 'Thắp 4 Ngôi Sao Nhỏ Cho Cô Giáo',
    subtitle: 'Ở trường em hay thưởng sao vàng cho các bạn nhỏ, hôm nay để anh tặng lại 4 ngôi sao nhỏ cho cô giáo Hồng Vân nhé.',
    words: ['Cảm ơn', 'em vì', 'luôn dịu', 'dàng nhé'],
    completeMessage:
      'Bốn ngôi sao vàng xuất sắc nhất dành cho cô giáo Hồng Vân — người luôn kiên nhẫn, tận tâm với học trò và ấm áp mỗi ngày.',
    replayLabel: 'Thắp lại một lần nữa',
  },

  cakes: {
    eyebrow: 'MAKE A QUIET WISH',
    title: 'Chọn Chiếc Bánh Tuổi 26',
    subtitle: 'Chọn một vị bánh thanh nhẹ em thích, ước một điều thật nhỏ rồi thổi nến nhé.',
    flavors: [
      {
        id: 'vanilla-jasmine',
        name: 'Kem Vani Hoa Nhài',
        englishName: 'Vanilla Jasmine',
        description: 'Ngọt thanh, nhẹ mùi hoa trắng và kem tươi dịu',
        baseColor: '#F7F1E5',
        icingColor: '#FFFDF8',
        accentColor: '#D48C94',
        spongeColor: '#F2E3C6',
        fillingColor: '#EBD5D8',
        previewGradient: 'linear-gradient(145deg, #FFFDF8 0%, #F4E9D8 100%)',
      },
      {
        id: 'rose-strawberry',
        name: 'Dâu Tây Mây Hồng',
        englishName: 'Rose Cloud Berry',
        description: 'Sắc hồng phấn dịu dàng cùng hương dâu chín nhẹ',
        baseColor: '#F3D8DC',
        icingColor: '#FCEEEF',
        accentColor: '#C5A059',
        spongeColor: '#F5E1E4',
        fillingColor: '#D98A95',
        previewGradient: 'linear-gradient(145deg, #FCEEEF 0%, #ECC9CF 100%)',
      },
      {
        id: 'matcha-cream',
        name: 'Trà Xanh Nhẹ Nhàng',
        englishName: 'Soft Matcha',
        description: 'Thanh mát, ít ngọt như hương trà sớm giữa trời trong lành',
        baseColor: '#DCE4D5',
        icingColor: '#F5F7F0',
        accentColor: '#C5A059',
        spongeColor: '#C8D6BC',
        fillingColor: '#EFECE2',
        previewGradient: 'linear-gradient(145deg, #F5F7F0 0%, #D5E0CC 100%)',
      },
      {
        id: 'warm-cocoa',
        name: 'Socola Ấm Áp',
        englishName: 'Warm Cocoa',
        description: 'Đậm đà vừa phải, ấm áp như một buổi tối se lạnh bình yên',
        baseColor: '#7A5C58',
        icingColor: '#5E4440',
        accentColor: '#E5D4B3',
        spongeColor: '#694C47',
        fillingColor: '#D8BFA8',
        previewGradient: 'linear-gradient(145deg, #8B6C67 0%, #5B423E 100%)',
      },
    ] as CakeFlavor[],
  },

  flashcards: {
    eyebrow: 'LITTLE ENGLISH DICTIONARY',
    title: 'Từ Điển Nhỏ Về Hồng Vân',
    subtitle: 'Chạm vào từng tấm thẻ từ vựng để xem định nghĩa riêng mà anh viết cho em.',
    cards: [
      {
        id: 'fc-1',
        word: 'Bloom',
        phonetic: '/bluːm/',
        partOfSpeech: 'verb / noun',
        meaningForHer:
          'Cách em luôn tỏa sáng thật lặng lẽ — như những bông hoa dại tinh khôi nở dịu dàng bên triền đồi.',
        note: 'Em không cần ồn ào vẫn khiến mọi thứ xung quanh trở nên đẹp hơn.',
      },
      {
        id: 'fc-2',
        word: 'Bình yên',
        phonetic: '/ Serenity · Peace /',
        partOfSpeech: 'noun',
        meaningForHer:
          'Cảm giác nhẹ lòng giữa mây trời và gió mát — nơi anh luôn muốn đưa em đến mỗi khi em thấy mệt.',
        note: 'Hứa với em mình sẽ còn đi qua thật nhiều ngày thật bình yên bên nhau nữa nhé.',
      },
      {
        id: 'fc-3',
        word: 'Classroom',
        phonetic: '/ˈklæs.ruːm/',
        partOfSpeech: 'noun',
        meaningForHer:
          'Nơi giọng nói dịu dàng của cô Hồng Vân gieo từng từ tiếng Anh đầu đời cho những đôi mắt học trò nhỏ xíu.',
        note: 'Anh luôn thấy mắt em sáng lên mỗi khi kể chuyện về trường và các bé.',
      },
      {
        id: 'fc-4',
        word: 'Home',
        phonetic: '/hoʊm/',
        partOfSpeech: 'noun',
        meaningForHer:
          'Nơi có em, có bình hoa nhỏ trên bàn, và sự bình yên thật nhẹ sau mỗi buổi tan trường.',
        note: 'Cảm ơn Hồng Vân vì đã là nhà của anh.',
      },
    ] as FlashcardItem[],
  },

  loveLetter: {
    eyebrow: 'A LETTER FOR YOU',
    envelopeTitle: 'Gửi Hồng Vân, ngày em tròn 26 tuổi',
    envelopeHint: 'Chạm nhẹ vào dấu sáp để mở thư',
    sealText: 'HV',
    salutation: 'Hồng Vân thương mến,',
    paragraphs: [
      'Chúc mừng sinh nhật tuổi 26 của em. Anh biết em thích những điều đơn giản, không thích sự ồn ào hay phô trương, nên anh chỉ muốn viết vài dòng thật chậm, thật thật lòng để em đọc lúc yên tĩnh.',
      'Anh luôn thấy thật đẹp mỗi khi nghe em say sưa kể chuyện trường lớp, kể về những câu nói ngây ngô của mấy bạn nhỏ trong giờ tiếng Anh. Dù có những hôm đứng lớp cả ngày giọng hơi khản, mắt hơi mỏi, em vẫn luôn giữ trọn sự kiên nhẫn và dịu dàng với học trò của mình.',
      'Anh cũng biết em là người nhạy cảm, hay suy nghĩ nhiều và đôi khi tự giữ nỗi buồn trong lòng để không làm người khác bận tâm. Sang tuổi 26 rồi, anh mong em cho phép bản thân được nghỉ ngơi nhiều hơn một chút, bớt tự khắt khe với chính mình hơn một chút.',
      'Mỗi khi ngoài kia hơi vội vã, anh chỉ muốn cắm cho em một bình hoa nhỏ em thích, hoặc nắm tay em đi đến một nơi nhiều mây gió và cây xanh, ngồi thật yên nghe em kể mọi chuyện trên đời.',
      'Chúc cô giáo nhỏ của anh một tuổi 26 thật khỏe mạnh, giữ được giọng nói trong trẻo, giữ được niềm vui bên mái trường và luôn thấy bình yên khi đi bên cạnh anh.',
    ],
    closing: 'Thương em thật nhiều,',
    signature: 'Chồng của em',
  },

  wishes: {
    eyebrow: 'GENTLE WISHES FOR 26',
    title: 'Những Lời Chúc Nhỏ Cho Tuổi 26',
    subtitle: 'Lướt qua từng lời chúc nhẹ, hoặc viết lại một điều ước nhỏ của riêng em cho năm nay.',
    items: [
      {
        id: 'w1',
        tag: 'Hoa & Bình yên',
        englishLine: 'Fresh flowers & quiet mornings.',
        text: 'Chúc bàn làm việc của em luôn có những bông hoa nhỏ tươi tắn, và mỗi sáng thức dậy lòng em đều thấy nhẹ nhàng, an yên.',
      },
      {
        id: 'w2',
        tag: 'Trường học & Học trò',
        englishLine: 'A clear voice & joyful classes.',
        text: 'Chúc cổ họng em luôn khỏe, mỗi tiết dạy tiếng Anh đều ngập tràn tiếng cười trong trẻo của những bạn nhỏ ngoan ngoãn, yêu quý cô.',
      },
      {
        id: 'w3',
        tag: 'Đồi núi mây mờ',
        englishLine: 'Misty hills & unhurried trips.',
        text: 'Chúc tuổi 26 của mình có thêm những chuyến đi ngắm mây thật chậm, đón gió sớm và uống trà ấm giữa trời se lạnh.',
      },
      {
        id: 'w4',
        tag: 'Hoa & Bình yên',
        englishLine: 'Rest without guilt.',
        text: 'Chúc trái tim nhạy cảm của em luôn được nâng niu — có thật nhiều giấc ngủ sâu và không phải một mình lo nghĩ chuyện nhỏ nhặt nữa.',
      },
      {
        id: 'w5',
        tag: 'Trường học & Học trò',
        englishLine: 'Little seeds, bright futures.',
        text: 'Mỗi từ tiếng Anh em dạy hôm nay đều là một hạt mầm đẹp — chúc em luôn tìm thấy niềm hạnh phúc bình dị từ mái trường mình yêu.',
      },
      {
        id: 'w6',
        tag: 'Đồi núi mây mờ',
        englishLine: 'Always held gently.',
        text: 'Dù là một ngày đi dạy bận rộn hay một buổi chiều gió mát bình yên, anh vẫn luôn đi chậm lại để ở ngay bên cạnh em.',
      },
    ] as WishItem[],
  },

  giftVoucher: {
    eyebrow: 'ONE MORE LITTLE THING',
    teaserTitle: 'Một tấm phiếu nhỏ ngoài đời thực',
    teaserSubtitle: 'Chạm nhẹ để mở món quà anh chuẩn bị riêng cho em',
    voucherCode: 'HONG-VAN-26',
    voucherTitle: 'Phiếu Đặc Quyền Tuổi 26',
    voucherDescription:
      '01 bó hoa tươi đúng loài em thích + 01 chuyến đi thật chậm đến nơi có mây trời, núi đồi và sự bình yên trọn vẹn cùng anh.',
    voucherFootnote: 'Có hiệu lực bất cứ ngày nào em muốn · Không giới hạn thời gian sử dụng',
  },

  footer: {
    closingLine: 'Chúc mừng sinh nhật tuổi 26 thật bình yên, Hồng Vân.',
    englishLine: 'Flowers, misty hills, and a heart full of love — only for you.',
    signature: 'Từ chồng của em · The Gift',
  },
} as const;
