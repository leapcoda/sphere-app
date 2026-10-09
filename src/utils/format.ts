/** 格式化手机号码：去除所有非数字再截取 11 位（188 8888 8888）*/
export const formatPhoneNumber = (raw: string): string => {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)} ${digits.slice(3)}`;
  return `${digits.slice(0, 3)} ${digits.slice(3, 7)} ${digits.slice(7)}`;
};

/** 时间函数的参数：Date、毫秒数、ISO 字符串 */
export type TimeInput = Date | number | string;

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

// 时间单位对应的毫秒数
const TIME_UNITS: Array<[Intl.RelativeTimeFormatUnit, number]> = [
  ['year', 365 * DAY],
  ['month', 30 * DAY],
  ['week', 7 * DAY],
  ['day', DAY],
  ['hour', HOUR],
  ['minute', MINUTE],
];

// 中文相对时间格式化器
const relativeTimeFormat = new Intl.RelativeTimeFormat('zh-CN', { numeric: 'auto' });

/**
 * 格式化提交时间
 *   < 1 分钟（刚刚）
 *   1 ~ 59 分钟（N 分钟前）
 *   1 ~ 23 小时（N 小时前）
 *   1 天（昨天）
 *   2 天（前天）
 *   3 ~ 6 天（N 天前）
 *   7 ~ 13 天（上周）
 *   14 ~ 29 天（N 周前）
 *   30 ~ 59 天（上个月）
 *   60 ~ 364 天（N 个月前）
 *   365 ~ 729 天（去年）
 *   ≥ 730 天（N 年前）
 *
 * @param time 提交时间
 */
export const formatCommitTime = (time: TimeInput): string => {
  const diff = new Date(time).getTime() - Date.now();
  const hit = TIME_UNITS.find(([, ms]) => Math.abs(diff) >= ms);
  if (!hit) return '刚刚';
  return relativeTimeFormat
    .format(Math.trunc(diff / hit[1]), hit[0])
    .replace(/(\d)(\D)/, '$1 $2');
};

// 时分：07:30
const timeFormat = new Intl.DateTimeFormat('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false });
// 年月日：2026年9月30日
const fullDateFormat = new Intl.DateTimeFormat('zh-CN', { year: 'numeric', month: 'short', day: 'numeric' });
// 月日：9月30日
const dateFormat = new Intl.DateTimeFormat('zh-CN', { month: 'short', day: 'numeric' });
// 周：周三
const weekdayFormat = new Intl.DateTimeFormat('zh-CN', { weekday: 'short' });

/** 当天零点的时间戳 */
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

/** 本周零点的时间戳 */
const startOfWeek = (d: Date) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7)).getTime();

/** 消息时间处于本年则不显示年份 */
const getDateText = (date: Date, now: Date) =>
  (date.getFullYear() === now.getFullYear() ? dateFormat : fullDateFormat).format(date);

/** 消息时间处于哪个范围：今天 / 昨天 / 本周 / 更早 */
const getRange = (date: Date, now: Date): 'today' | 'yesterday' | 'thisWeek' | 'older' => {
  const days = (startOfDay(now) - startOfDay(date)) / DAY;
  // days 为负：消息时间来自服务端，now 来自本机时钟，消息时间晚于当前时间兜底
  if (days <= 0) return 'today';
  if (days === 1) return 'yesterday';
  return startOfDay(date) >= startOfWeek(now) ? 'thisWeek' : 'older';
};

/**
 * 格式化消息时间
 *
 * @param time 消息时间
 * @param options withTime 显示几点几分（聊天气泡：true，消息列表：false）；now 基准时间
 */
export const formatMessageTime = (
  time: TimeInput, { now = new Date(), withTime = true }: { now?: Date; withTime?: boolean } = {},
): string => {
  const date = new Date(time);
  const timeText = timeFormat.format(date);
  const join = (dateText: string) => (withTime ? `${dateText} ${timeText}` : dateText);
  switch (getRange(date, now)) {
    case 'today':
      return timeText;
    case 'yesterday':
      return join('昨天');
    case 'thisWeek':
      return join(weekdayFormat.format(date));
    case 'older':
      return join(getDateText(date, now));
  }
};