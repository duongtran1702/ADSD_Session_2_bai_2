const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
];
function markDone(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: true } : t));
}
function isValidIsoDate(value) {
  if (typeof value !== 'string') {
    return false;
  }
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) {
    return false;
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}
function addTask(list, title, due) {
  if (typeof title !== 'string') {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  const trimmedTitle = title.trim();
  if (trimmedTitle.length === 0) {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  if (trimmedTitle.length > 60) {
    throw new Error('Tiêu đề tối đa 60 ký tự');
  }
  if (due !== null && !isValidIsoDate(due)) {
    throw new Error('Hạn phải là null hoặc ngày có thật dạng YYYY-MM-DD');
  }
  let maxId = 0;
  for (const item of list) {
    const match = typeof item.id === 'string' ? /^T(\d+)$/.exec(item.id) : null;
    if (match) {
      const num = Number(match[1]);
      if (num > maxId) {
        maxId = num;
      }
    }
  }
  const newTask = {
    id: `T${maxId + 1}`,
    title: trimmedTitle,
    due,
    done: false,
  };
  return [...list, newTask];
}
module.exports = { tasks, markDone, addTask };
