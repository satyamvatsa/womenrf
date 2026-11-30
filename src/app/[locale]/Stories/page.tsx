'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { STORIES } from '@/lib/stories';
import type { Story, StoryBlock } from '@/lib/stories';

const PAGE_TITLE = `Stories`;
const PAGE_DESCRIPTION = `Personal stories shared with Women's Rights First, including the stories of our 16 Days of Activism campaign.`;

function getLocalePrefix(pathname: string): string {
  const first = pathname.split('/').filter(Boolean)[0];
  if (first === 'fa' || first === 'ps' || first === 'en') {
    return `/${first}`;
  }
  return '/en';
}

function StoriesList({ localePrefix }: { localePrefix: string }) {
  return (
    <div className="min-h-screen bg-gray-50 py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-left">
          <h1 className="font-heading mb-4 text-4xl font-bold leading-tight text-wrf-black lg:text-5xl">
            {PAGE_TITLE}
          </h1>
          <p className="font-body max-w-3xl text-lg leading-relaxed text-gray-700">
            {PAGE_DESCRIPTION}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {STORIES.map((story: Story) => (
            <Link
              key={story.slug}
              href={`${localePrefix}/Stories?slug=${story.slug}`}
              className="group flex flex-col overflow-hidden bg-white shadow-md transition-shadow duration-300 hover:shadow-xl"
            >
              <div className="aspect-square w-full overflow-hidden bg-wrf-black">
                <img
                  src={story.cover}
                  alt={story.coverAlt}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex flex-wrap items-center gap-3">
                  <span className="bg-wrf-purple/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-wrf-purple">
                    {story.tag}
                  </span>
                  {story.date ? <span className="text-xs text-gray-500">{story.date}</span> : null}
                </div>
                <h2 className="mb-2 text-lg font-bold text-wrf-black">{story.title}</h2>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-gray-600">{story.excerpt}</p>
                <span className="text-sm font-bold uppercase tracking-wider text-wrf-coral">
                  Read the story
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function StoryBlockView({ block, caption }: { block: StoryBlock; caption: string }) {
  if (block.type === 'quote') {
    return (
      <blockquote className="font-heading border-l-4 border-wrf-coral pl-6 text-2xl font-bold leading-snug text-wrf-black">
        {block.text}
      </blockquote>
    );
  }
  if (block.type === 'heading') {
    return (
      <h2 className="font-heading pt-6 text-2xl font-bold leading-snug text-wrf-black">{block.text}</h2>
    );
  }
  if (block.type === 'image') {
    return (
      <figure className="my-10">
        <img src={block.src} alt={block.alt} className="mx-auto w-full max-w-md shadow-lg" />
        {caption ? (
          <figcaption className="mt-2 text-center text-xs text-gray-500">{caption}</figcaption>
        ) : null}
      </figure>
    );
  }
  return <p className="font-body text-lg leading-relaxed text-gray-800">{block.text}</p>;
}

function StoryDetail({ story, localePrefix }: { story: Story; localePrefix: string }) {
  return (
    <article className="min-h-screen bg-gray-50 py-12 md:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href={`${localePrefix}/Stories`}
          className="mb-8 inline-block text-sm font-bold uppercase tracking-wider text-wrf-purple transition-colors hover:text-wrf-coral"
        >
          Back to all stories
        </Link>

        <div className="grid items-center gap-10 md:grid-cols-2">
          <div dir="ltr" className="text-left">
            <span className="bg-wrf-purple/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-wrf-purple">
              {story.tag}
            </span>
            <h1 className="font-heading mt-4 text-4xl font-bold leading-tight text-wrf-black lg:text-5xl">
              {story.title}
            </h1>
            <p className="font-body mt-4 text-lg leading-relaxed text-gray-700">{story.subtitle}</p>
            <p className="mt-6 text-sm text-gray-500">
              {story.date ? `By ${story.author} | ${story.date}` : `By ${story.author}`}
            </p>
          </div>
          <div>
            <img src={story.cover} alt={story.coverAlt} className="mx-auto w-full max-w-md shadow-xl" />
            {story.imageCaption ? (
              <p className="mt-2 text-center text-xs text-gray-500">{story.imageCaption}</p>
            ) : null}
          </div>
        </div>

        <div dir="ltr" className="mx-auto mt-14 max-w-2xl space-y-6 text-left">
          {story.body.map((block: StoryBlock, index: number) => (
            <StoryBlockView key={index} block={block} caption={story.imageCaption} />
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-2xl border-t border-gray-300 pt-8">
          <Link
            href={`${localePrefix}/Stories`}
            className="text-sm font-bold uppercase tracking-wider text-wrf-purple transition-colors hover:text-wrf-coral"
          >
            Back to all stories
          </Link>
        </div>
      </div>
    </article>
  );
}

function StoriesPageInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const localePrefix = getLocalePrefix(pathname || '');
  const slug = searchParams.get('slug');
  const story = slug ? STORIES.find((s: Story) => s.slug === slug) : undefined;

  if (story) {
    return <StoryDetail story={story} localePrefix={localePrefix} />;
  }
  return <StoriesList localePrefix={localePrefix} />;
}

export default function StoriesPage() {
  return (
    <Suspense fallback={<div className="min-h-[40vh] bg-gray-50" />}>
      <StoriesPageInner />
    </Suspense>
  );
}
