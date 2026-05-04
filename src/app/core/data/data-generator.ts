import { Comment } from '../models/comment.model';
import { Post } from '../models/post.model';
import { User } from '../models/user.model';

const FIRST_NAMES = [
  'Liam', 'Olivia', 'Noah', 'Emma', 'Amelia', 'Sophia', 'Mason', 'Mia',
  'Lucas', 'Isabella', 'Ethan', 'Harper', 'Ava', 'James', 'Evelyn'
];

const LAST_NAMES = [
  'Smith', 'Johnson', 'Brown', 'Taylor', 'Anderson', 'Thomas', 'Jackson',
  'White', 'Harris', 'Martin', 'Thompson', 'Moore', 'Clark', 'Lewis'
];

const TITLE_WORDS = [
  'Angular', 'Signals', 'Performance', 'Rendering', 'Virtual', 'Scroll',
  'Optimization', 'State', 'Search', 'Reactive', 'Standalone', 'Template',
  'Dialog', 'Keyboard', 'Focus', 'UI', 'Store', 'List', 'Header', 'Sticky'
];

const BODY_SENTENCES = [
  'This demo focuses on responsive rendering and smooth scrolling.',
  'The implementation should avoid unnecessary DOM churn.',
  'Variable item heights make virtualization more challenging.',
  'Keyboard navigation improves accessibility and usability.',
  'Filtering and sorting should feel instant to the user.',
  'A tiny local store is enough for this assignment.',
  'Signals can simplify derived state in Angular applications.',
  'Debounced search prevents excessive recalculation while typing.',
  'TrackBy helps keep DOM updates predictable and efficient.',
  'The layout should remain clean and easy to scan.',
  'Generated data should be realistic enough to vary card heights.',
  'Sticky headers provide useful context while scrolling long lists.'
];

const COMMENT_SENTENCES = [
  'Great point, this would make the UI easier to use.',
  'I like the direction, but the scrolling math needs care.',
  'This looks fast enough for a demo.',
  'The dialog content feels clear and lightweight.',
  'Search and filtering together work nicely here.',
  'Variable heights are always the tricky part.',
  'Nice improvement over rendering the full list.',
  'Would be good to keep keyboard support polished.'
];

function mulberry32(seed: number): () => number {
  let t = seed >>> 0;

  return () => {
    t += 0x6D2B79F5;
    let r = Math.imul(t ^ (t >>> 15), t | 1);
    r ^= r + Math.imul(r ^ (r >>> 7), r | 61);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(items: readonly T[], random: () => number): T {
  return items[Math.floor(random() * items.length)];
}

function randomInt(min: number, max: number, random: () => number): number {
  return Math.floor(random() * (max - min + 1)) + min;
}

function buildSentenceBlock(
  pool: readonly string[],
  min: number,
  max: number,
  random: () => number
): string {
  const count = randomInt(min, max, random);
  return Array.from({ length: count }, () => pick(pool, random)).join(' ');
}

function buildTitle(random: () => number): string {
  const count = randomInt(2, 5, random);
  return Array.from({ length: count }, () => pick(TITLE_WORDS, random)).join(' ');
}

function makeCreatedAt(daysBack: number, random: () => number): number {
  const now = Date.now();
  const offsetDays = randomInt(0, daysBack, random);
  const offsetMs = offsetDays * 24 * 60 * 60 * 1000 + randomInt(0, 86400000, random);
  return now - offsetMs;
}

export function generateUsers(count: number): User[] {
  return Array.from({ length: count }, (_, index) => {
    const id = index + 1;
    const random = mulberry32(id * 101);

    const firstName = pick(FIRST_NAMES, random);
    const lastName = pick(LAST_NAMES, random);
    const name = `${firstName} ${lastName}`;
    const email = `${firstName}.${lastName}.${id}@demo.test`.toLowerCase();
    const bio = buildSentenceBlock(BODY_SENTENCES, 1, 4, random);

    return {
      id,
      name,
      email,
      bio,
      createdAt: makeCreatedAt(2000, random),
    };
  });
}

export function generatePosts(count: number, users: readonly User[]): Post[] {
  return Array.from({ length: count }, (_, index) => {
    const id = index + 1;
    const random = mulberry32(id * 211);

    const user = users[Math.floor(random() * users.length)];

    return {
      id,
      userId: user.id,
      title: buildTitle(random),
      body: buildSentenceBlock(BODY_SENTENCES, 2, 10, random),
      createdAt: makeCreatedAt(1200, random),
    };
  });
}

export function generateCommentsForPost(postId: number): Comment[] {
  const random = mulberry32(postId * 307);
  const count = randomInt(2, 15, random);

  return Array.from({ length: count }, (_, index) => ({
    id: postId * 100 + index + 1,
    postId,
    author: `${pick(FIRST_NAMES, random)} ${pick(LAST_NAMES, random)}`,
    body: buildSentenceBlock(COMMENT_SENTENCES, 1, 3, random),
    createdAt: makeCreatedAt(365, random),
  }));
}
