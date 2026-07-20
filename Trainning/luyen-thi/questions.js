/**
 * Ngân hàng câu hỏi toán lớp 1
 * Bao gồm: Cộng, Trừ, So sánh, Điền số, Hình học cơ bản
 */

const QUESTION_BANK = [
  // ===== CỘNG (trong phạm vi 10) =====
  { id: 1, text: "1 + 1 = ?", options: [2, 3, 1, 0], answer: 2, category: "Cộng" },
  { id: 2, text: "2 + 3 = ?", options: [4, 5, 6, 3], answer: 5, category: "Cộng" },
  { id: 3, text: "4 + 2 = ?", options: [5, 7, 6, 8], answer: 6, category: "Cộng" },
  { id: 4, text: "3 + 3 = ?", options: [5, 6, 7, 4], answer: 6, category: "Cộng" },
  { id: 5, text: "5 + 2 = ?", options: [6, 8, 7, 9], answer: 7, category: "Cộng" },
  { id: 6, text: "6 + 3 = ?", options: [8, 10, 9, 7], answer: 9, category: "Cộng" },
  { id: 7, text: "7 + 2 = ?", options: [8, 10, 9, 11], answer: 9, category: "Cộng" },
  { id: 8, text: "4 + 4 = ?", options: [7, 9, 8, 6], answer: 8, category: "Cộng" },
  { id: 9, text: "5 + 5 = ?", options: [9, 11, 8, 10], answer: 10, category: "Cộng" },
  { id: 10, text: "3 + 6 = ?", options: [8, 10, 9, 7], answer: 9, category: "Cộng" },
  { id: 11, text: "1 + 7 = ?", options: [7, 9, 8, 6], answer: 8, category: "Cộng" },
  { id: 12, text: "2 + 8 = ?", options: [9, 11, 10, 8], answer: 10, category: "Cộng" },
  { id: 13, text: "0 + 5 = ?", options: [4, 6, 5, 0], answer: 5, category: "Cộng" },
  { id: 14, text: "6 + 4 = ?", options: [9, 11, 10, 8], answer: 10, category: "Cộng" },
  { id: 15, text: "3 + 4 = ?", options: [6, 8, 7, 5], answer: 7, category: "Cộng" },

  // ===== CỘNG (trong phạm vi 20) =====
  { id: 16, text: "8 + 5 = ?", options: [12, 14, 13, 11], answer: 13, category: "Cộng" },
  { id: 17, text: "9 + 3 = ?", options: [11, 13, 12, 10], answer: 12, category: "Cộng" },
  { id: 18, text: "7 + 6 = ?", options: [12, 14, 13, 11], answer: 13, category: "Cộng" },
  { id: 19, text: "8 + 8 = ?", options: [15, 17, 16, 14], answer: 16, category: "Cộng" },
  { id: 20, text: "9 + 6 = ?", options: [14, 16, 15, 13], answer: 15, category: "Cộng" },
  { id: 21, text: "7 + 8 = ?", options: [14, 16, 15, 13], answer: 15, category: "Cộng" },
  { id: 22, text: "6 + 7 = ?", options: [12, 14, 13, 11], answer: 13, category: "Cộng" },
  { id: 23, text: "9 + 9 = ?", options: [17, 19, 18, 16], answer: 18, category: "Cộng" },
  { id: 24, text: "5 + 8 = ?", options: [12, 14, 13, 11], answer: 13, category: "Cộng" },
  { id: 25, text: "10 + 5 = ?", options: [14, 16, 15, 13], answer: 15, category: "Cộng" },

  // ===== TRỪ (trong phạm vi 10) =====
  { id: 26, text: "5 - 2 = ?", options: [2, 4, 3, 1], answer: 3, category: "Trừ" },
  { id: 27, text: "7 - 3 = ?", options: [3, 5, 4, 6], answer: 4, category: "Trừ" },
  { id: 28, text: "9 - 4 = ?", options: [4, 6, 5, 7], answer: 5, category: "Trừ" },
  { id: 29, text: "8 - 5 = ?", options: [2, 4, 3, 1], answer: 3, category: "Trừ" },
  { id: 30, text: "10 - 3 = ?", options: [6, 8, 7, 9], answer: 7, category: "Trừ" },
  { id: 31, text: "6 - 2 = ?", options: [3, 5, 4, 6], answer: 4, category: "Trừ" },
  { id: 32, text: "8 - 4 = ?", options: [3, 5, 4, 6], answer: 4, category: "Trừ" },
  { id: 33, text: "10 - 6 = ?", options: [3, 5, 4, 6], answer: 4, category: "Trừ" },
  { id: 34, text: "7 - 5 = ?", options: [1, 3, 2, 4], answer: 2, category: "Trừ" },
  { id: 35, text: "9 - 9 = ?", options: [1, 2, 0, 3], answer: 0, category: "Trừ" },
  { id: 36, text: "6 - 6 = ?", options: [1, 2, 0, 3], answer: 0, category: "Trừ" },
  { id: 37, text: "5 - 0 = ?", options: [4, 6, 5, 0], answer: 5, category: "Trừ" },
  { id: 38, text: "10 - 1 = ?", options: [8, 10, 9, 7], answer: 9, category: "Trừ" },
  { id: 39, text: "4 - 3 = ?", options: [0, 2, 1, 3], answer: 1, category: "Trừ" },
  { id: 40, text: "10 - 4 = ?", options: [5, 7, 6, 8], answer: 6, category: "Trừ" },

  // ===== TRỪ (trong phạm vi 20) =====
  { id: 41, text: "15 - 7 = ?", options: [6, 9, 8, 7], answer: 8, category: "Trừ" },
  { id: 42, text: "13 - 5 = ?", options: [7, 9, 8, 6], answer: 8, category: "Trừ" },
  { id: 43, text: "17 - 9 = ?", options: [6, 9, 8, 10], answer: 8, category: "Trừ" },
  { id: 44, text: "12 - 4 = ?", options: [7, 9, 8, 6], answer: 8, category: "Trừ" },
  { id: 45, text: "16 - 8 = ?", options: [6, 10, 8, 7], answer: 8, category: "Trừ" },
  { id: 46, text: "14 - 6 = ?", options: [9, 7, 8, 6], answer: 8, category: "Trừ" },
  { id: 47, text: "11 - 3 = ?", options: [7, 9, 8, 6], answer: 8, category: "Trừ" },
  { id: 48, text: "18 - 9 = ?", options: [8, 10, 9, 7], answer: 9, category: "Trừ" },
  { id: 49, text: "20 - 8 = ?", options: [11, 13, 12, 10], answer: 12, category: "Trừ" },
  { id: 50, text: "15 - 6 = ?", options: [8, 10, 9, 7], answer: 9, category: "Trừ" },

  // ===== SO SÁNH =====
  { id: 51, text: "Số nào lớn hơn: 7 hay 5?", options: [5, 8, 7, 6], answer: 7, category: "So sánh" },
  { id: 52, text: "Số nào bé hơn: 3 hay 8?", options: [8, 5, 3, 6], answer: 3, category: "So sánh" },
  { id: 53, text: "Số nào lớn hơn: 9 hay 6?", options: [6, 8, 9, 7], answer: 9, category: "So sánh" },
  { id: 54, text: "Số nào bé hơn: 10 hay 4?", options: [10, 5, 4, 7], answer: 4, category: "So sánh" },
  { id: 55, text: "5 ○ 3: Dấu nào đúng?", options: ["=", "+", ">", "<"], answer: ">", category: "So sánh" },
  { id: 56, text: "2 ○ 7: Dấu nào đúng?", options: ["=", ">", "<", "+"], answer: "<", category: "So sánh" },
  { id: 57, text: "6 ○ 6: Dấu nào đúng?", options: ["<", ">", "=", "-"], answer: "=", category: "So sánh" },
  { id: 58, text: "Số nào lớn nhất: 3, 7, 5?", options: [3, 5, 7, 6], answer: 7, category: "So sánh" },
  { id: 59, text: "Số nào bé nhất: 8, 2, 5?", options: [8, 5, 2, 4], answer: 2, category: "So sánh" },
  { id: 60, text: "Số nào lớn hơn: 10 hay 9?", options: [9, 8, 10, 11], answer: 10, category: "So sánh" },

  // ===== ĐIỀN SỐ / SỐ THỨ TỰ =====
  { id: 61, text: "Số liền sau của 5 là?", options: [4, 7, 6, 8], answer: 6, category: "Số học" },
  { id: 62, text: "Số liền trước của 9 là?", options: [10, 7, 8, 6], answer: 8, category: "Số học" },
  { id: 63, text: "Số liền sau của 10 là?", options: [9, 12, 11, 13], answer: 11, category: "Số học" },
  { id: 64, text: "Số liền trước của 15 là?", options: [16, 13, 14, 12], answer: 14, category: "Số học" },
  { id: 65, text: "Số liền sau của 19 là?", options: [18, 21, 20, 22], answer: 20, category: "Số học" },
  { id: 66, text: "Điền vào chỗ trống: 3, 4, __, 6", options: [3, 7, 5, 4], answer: 5, category: "Số học" },
  { id: 67, text: "Điền vào chỗ trống: 7, 8, 9, __", options: [11, 8, 10, 9], answer: 10, category: "Số học" },
  { id: 68, text: "Điền vào chỗ trống: 12, __, 14", options: [11, 15, 13, 16], answer: 13, category: "Số học" },
  { id: 69, text: "Số nào đứng giữa 6 và 8?", options: [5, 9, 7, 6], answer: 7, category: "Số học" },
  { id: 70, text: "Có bao nhiêu số từ 1 đến 5?", options: [4, 6, 5, 7], answer: 5, category: "Số học" },

  // ===== TOÁN CÓ LỜI VĂN =====
  { id: 71, text: "Lan có 3 quả táo, mẹ cho thêm 4 quả. Lan có tất cả bao nhiêu quả táo?", options: [6, 8, 7, 5], answer: 7, category: "Toán văn" },
  { id: 72, text: "Có 8 con gà, bán đi 3 con. Còn lại bao nhiêu con gà?", options: [4, 6, 5, 3], answer: 5, category: "Toán văn" },
  { id: 73, text: "Bình có 5 viên bi, Nam có 6 viên bi. Hai bạn có tất cả bao nhiêu viên bi?", options: [10, 12, 11, 9], answer: 11, category: "Toán văn" },
  { id: 74, text: "Trên cây có 9 con chim, bay đi 4 con. Còn bao nhiêu con chim?", options: [4, 6, 5, 3], answer: 5, category: "Toán văn" },
  { id: 75, text: "An có 7 cái kẹo, cho bạn 2 cái. An còn bao nhiêu cái kẹo?", options: [4, 6, 5, 7], answer: 5, category: "Toán văn" },
  { id: 76, text: "Trong hộp có 6 bút chì đỏ và 4 bút chì xanh. Tất cả có bao nhiêu bút chì?", options: [8, 12, 10, 9], answer: 10, category: "Toán văn" },
  { id: 77, text: "Mẹ mua 12 quả cam, đã ăn 5 quả. Còn lại bao nhiêu quả cam?", options: [6, 8, 7, 9], answer: 7, category: "Toán văn" },
  { id: 78, text: "Lớp có 15 học sinh, vắng 3 bạn. Có bao nhiêu bạn đi học?", options: [11, 13, 12, 14], answer: 12, category: "Toán văn" },
  { id: 79, text: "Hoa có 4 bông hoa hồng và 5 bông hoa cúc. Hoa có tất cả bao nhiêu bông hoa?", options: [8, 10, 9, 7], answer: 9, category: "Toán văn" },
  { id: 80, text: "Trong vườn có 10 con bướm, bay đến thêm 6 con. Có tất cả bao nhiêu con bướm?", options: [15, 17, 16, 14], answer: 16, category: "Toán văn" },

  // ===== HÌNH HỌC CƠ BẢN =====
  { id: 81, text: "Hình vuông có bao nhiêu cạnh?", options: [3, 5, 4, 6], answer: 4, category: "Hình học" },
  { id: 82, text: "Hình tam giác có bao nhiêu góc?", options: [2, 4, 3, 5], answer: 3, category: "Hình học" },
  { id: 83, text: "Hình tròn có bao nhiêu cạnh thẳng?", options: [1, 2, 0, 3], answer: 0, category: "Hình học" },
  { id: 84, text: "Hình chữ nhật có bao nhiêu cạnh?", options: [3, 5, 4, 6], answer: 4, category: "Hình học" },
  { id: 85, text: "Hình nào có 3 cạnh?", options: ["Hình vuông", "Hình tròn", "Hình tam giác", "Hình chữ nhật"], answer: "Hình tam giác", category: "Hình học" },

  // ===== ĐO LƯỜNG / THỜI GIAN CƠ BẢN =====
  { id: 86, text: "1 tuần có bao nhiêu ngày?", options: [5, 8, 7, 6], answer: 7, category: "Đo lường" },
  { id: 87, text: "1 ngày có bao nhiêu giờ?", options: [12, 48, 24, 36], answer: 24, category: "Đo lường" },
  { id: 88, text: "1 giờ có bao nhiêu phút?", options: [30, 100, 60, 50], answer: 60, category: "Đo lường" },
  { id: 89, text: "Tháng nào có ít ngày nhất?", options: ["Tháng 1", "Tháng 3", "Tháng 2", "Tháng 4"], answer: "Tháng 2", category: "Đo lường" },
  { id: 90, text: "1 năm có bao nhiêu tháng?", options: [10, 14, 12, 11], answer: 12, category: "Đo lường" },

  // ===== THÊM CÁC CÂU CỘNG TRỪ ĐỂ ĐỦ 110 CÂU =====
  { id: 91, text: "4 + 7 = ?", options: [10, 12, 11, 9], answer: 11, category: "Cộng" },
  { id: 92, text: "6 + 8 = ?", options: [13, 15, 14, 12], answer: 14, category: "Cộng" },
  { id: 93, text: "5 + 9 = ?", options: [13, 15, 14, 12], answer: 14, category: "Cộng" },
  { id: 94, text: "7 + 7 = ?", options: [13, 15, 14, 12], answer: 14, category: "Cộng" },
  { id: 95, text: "3 + 9 = ?", options: [11, 13, 12, 10], answer: 12, category: "Cộng" },
  { id: 96, text: "14 - 5 = ?", options: [8, 10, 9, 7], answer: 9, category: "Trừ" },
  { id: 97, text: "16 - 7 = ?", options: [8, 10, 9, 7], answer: 9, category: "Trừ" },
  { id: 98, text: "13 - 8 = ?", options: [4, 6, 5, 7], answer: 5, category: "Trừ" },
  { id: 99, text: "11 - 4 = ?", options: [6, 8, 7, 5], answer: 7, category: "Trừ" },
  { id: 100, text: "20 - 5 = ?", options: [14, 16, 15, 13], answer: 15, category: "Trừ" },
  { id: 101, text: "2 + 6 = ?", options: [7, 9, 8, 6], answer: 8, category: "Cộng" },
  { id: 102, text: "9 - 5 = ?", options: [3, 5, 4, 6], answer: 4, category: "Trừ" },
  { id: 103, text: "6 + 5 = ?", options: [10, 12, 11, 9], answer: 11, category: "Cộng" },
  { id: 104, text: "12 - 3 = ?", options: [8, 10, 9, 7], answer: 9, category: "Trừ" },
  { id: 105, text: "8 + 6 = ?", options: [13, 15, 14, 12], answer: 14, category: "Cộng" },
  { id: 106, text: "17 - 8 = ?", options: [8, 10, 9, 7], answer: 9, category: "Trừ" },
  { id: 107, text: "5 + 7 = ?", options: [11, 13, 12, 10], answer: 12, category: "Cộng" },
  { id: 108, text: "10 - 7 = ?", options: [2, 4, 3, 5], answer: 3, category: "Trừ" },
  { id: 109, text: "9 + 4 = ?", options: [12, 14, 13, 11], answer: 13, category: "Cộng" },
  { id: 110, text: "19 - 6 = ?", options: [12, 14, 13, 11], answer: 13, category: "Trừ" },
];

/**
 * Lấy ngẫu nhiên n câu từ ngân hàng câu hỏi
 * @param {number} count - Số lượng câu cần lấy
 * @returns {Array} Mảng câu hỏi đã xáo trộn
 */
function getRandomQuestions(count) {
  const shuffled = [...QUESTION_BANK].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, QUESTION_BANK.length)).map(q => {
    // Xáo trộn thứ tự đáp án
    const shuffledOptions = [...q.options].sort(() => Math.random() - 0.5);
    return { ...q, options: shuffledOptions };
  });
}

/**
 * Tổng số câu trong ngân hàng
 */
const TOTAL_QUESTIONS = QUESTION_BANK.length;
