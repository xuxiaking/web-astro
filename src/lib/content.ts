import { createReader } from '@keystatic/core/reader';
import { marked } from 'marked';
import keystaticConfig from '../../keystatic.config';

export const reader = createReader(process.cwd(), keystaticConfig);

export function renderMarkdown(md?: string | null): string {
  if (!md) return '';
  return marked.parse(md, { async: false }) as string;
}

export async function getMerchantConfig() {
  const data = await reader.singletons.merchant.read();
  if (!data) {
    throw new Error('缺少商家主体配置：请检查 src/content/site/merchant.json');
  }
  return data;
}

export async function getHomeData() {
  return (await reader.singletons.home.read()) ?? {
    banners: [],
    introTitle: '公司介绍',
    introSummary: '',
    introImage: null,
    seoTags: [],
  };
}

export async function getAboutData() {
  return (await reader.singletons.about.read()) ?? {
    pageTitle: '关于我们',
    subtitle: '',
    coverImage: null,
    highlights: [],
    body: '',
  };
}

export async function getContactData() {
  return (await reader.singletons.contact.read()) ?? {
    pageTitle: '联系我们',
    subtitle: '',
    businessHours: '',
    email: '',
    wechatId: '',
    wechatQr: null,
    mapLink: '',
    extraNote: '',
  };
}

export async function getAllProducts() {
  const entries = await reader.collections.products.all();
  return entries
    .map((item) => ({ slug: item.slug, ...item.entry }))
    .sort((a, b) => (a.sortOrder ?? 10) - (b.sortOrder ?? 10));
}

export async function getAllNews() {
  const entries = await reader.collections.news.all();
  return entries
    .map((item) => ({ slug: item.slug, ...item.entry }))
    .sort((a, b) => String(b.publishDate ?? '').localeCompare(String(a.publishDate ?? '')));
}

export async function getAllCases() {
  const entries = await reader.collections.cases.all();
  return entries.map((item) => ({ slug: item.slug, ...item.entry }));
}

export async function getAllVideos() {
  const entries = await reader.collections.videos.all();
  return entries.map((item) => ({ slug: item.slug, ...item.entry }));
}
