import { getPostBySlug, getPublishedPosts } from "@/lib/db/queries";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { formatDate } from "@/lib/utils";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { Metadata } from "next";

interface Props {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Not Found | My Trầm Yoga",
    };
  }

  const contentTitle = locale === "vi" ? post.title_vi : (post.title_en || post.title_vi);
  const contentDescription = locale === "vi" ? post.excerpt_vi : (post.excerpt_en || post.excerpt_vi);
  const title = (post as any).meta_title || contentTitle
  const description = (post as any).meta_description || contentDescription
  const ogImage = (post as any).og_image_url || post.cover_image_url

  return {
    title: `${title} | My Trầm Yoga`,
    description: description || undefined,
    openGraph: {
      title: `${title} | My Trầm Yoga`,
      description: description || undefined,
      images: ogImage ? [{ url: ogImage }] : [],
      type: "article",
      publishedTime: post.published_at || undefined,
      authors: post.author?.full_name ? [post.author.full_name] : [],
    },
  };
}

export default async function BlogPostDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  const post = await getPostBySlug(slug);
  const t = await getTranslations("Blog");

  if (!post) {
    notFound();
  }

  const title = locale === "vi" ? post.title_vi : (post.title_en || post.title_vi);
  const body = locale === "vi" ? post.body_vi : (post.body_en || post.body_vi);
  const excerpt = ((post as any).meta_description as string | null) || (locale === "vi" ? post.excerpt_vi : (post.excerpt_en || post.excerpt_vi));

  // Simple renderer for Tiptap JSON or HTML string
  const renderContent = (content: any) => {
    if (typeof content === "string") {
      return <div dangerouslySetInnerHTML={{ __html: content }} />;
    }
    // If it's Tiptap JSON, we might need a more complex renderer.
    // For now, let's just stringify if it's an object, or show a placeholder.
    if (typeof content === "object") {
      return (
        <div className="prose prose-stone prose-lg max-w-none dark:prose-invert">
          {/* This is a placeholder for actual Tiptap rendering logic */}
          <p className="text-stone-500 italic">[Content format not supported, please check editor]</p>
          <pre className="text-xs border p-4 overflow-auto">{JSON.stringify(content, null, 2)}</pre>
        </div>
      );
    }
    return null;
  };

  // JSON-LD for Search Engines
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "image": (post as any).og_image_url || post.cover_image_url,
    "datePublished": post.published_at,
    "dateModified": post.published_at,
    "author": {
      "@type": "Person",
      "name": post.author?.full_name || "My Trầm",
    },
    "description": excerpt,
  };

  const related = (await getPublishedPosts())
    .filter((candidate) => candidate.slug !== post.slug)
    .slice(0, 3)

  return (
    <main className="min-h-screen bg-white pb-20 pt-24 lg:pt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <article className="container mx-auto px-4 max-w-4xl">
        {/* Breadcrumb / Back button */}
        <Link 
          href={`/${locale}/blog`}
          className="inline-flex items-center text-stone-500 hover:text-primary transition-colors mb-8 group"
        >
          <span className="material-symbols-outlined mr-2 text-[20px] group-hover:-translate-x-1 transition-transform">
            arrow_back
          </span>
          {t("backToBlog")}
        </Link>

        {/* Header */}
        <header className="mb-12">
          <h1 className="text-4xl lg:text-5xl font-playfair font-bold text-primary mb-6 leading-tight">
            {title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-6 text-stone-500 text-sm">
            {post.author && (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full overflow-hidden relative border border-stone-100">
                  <Image
                    src={post.author.avatar_url || "/images/placeholders/avatar.png"}
                    alt={post.author.full_name}
                    fill
                    className="object-cover"
                  />
                </div>
                <span className="font-semibold text-stone-700">{post.author.full_name}</span>
              </div>
            )}
            
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">calendar_today</span>
              <span>
                {post.published_at ? formatDate(post.published_at) : formatDate(post.created_at)}
              </span>
            </div>
          </div>
        </header>

        {/* Cover Image */}
        {post.cover_image_url && (
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-12 shadow-xl shadow-stone-200">
            <Image
              src={post.cover_image_url}
              alt={title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Content */}
        <div className="prose prose-stone prose-lg lg:prose-xl max-w-none dark:prose-invert">
          {renderContent(body)}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`https://mytramyoga.vn/${locale}/blog/${post.slug}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-primary/20 px-4 py-2 text-sm hover:bg-primary/5"
          >
            Share Facebook
          </a>
          <a
            href={`https://mytramyoga.vn/${locale}/blog/${post.slug}`}
            className="rounded-full border border-primary/20 px-4 py-2 text-sm hover:bg-primary/5"
          >
            Copy link
          </a>
        </div>

        {/* Tags / Footer */}
        {(post as any).tags && (post as any).tags.length > 0 && (
          <footer className="mt-16 pt-8 border-t border-stone-100">
            <div className="flex flex-wrap gap-2">
              <span className="text-stone-500 mr-2 self-center">{t("tags")}:</span>
              {(post as any).tags.map((tag: string) => (
                <span 
                  key={tag}
                  className="px-3 py-1 bg-stone-50 text-stone-600 rounded-full text-sm font-medium hover:bg-stone-100 transition-colors cursor-default"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </footer>
        )}

        {related.length > 0 && (
          <section className="mt-16 border-t border-stone-100 pt-8">
            <h2 className="text-xl font-semibold text-primary mb-4">Related Posts</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {related.map((item) => (
                <Link key={item.id} href={`/blog/${item.slug}`} className="rounded-xl border border-primary/10 p-4 hover:bg-primary/5">
                  <h3 className="font-semibold">{locale === "vi" ? item.title_vi : (item.title_en || item.title_vi)}</h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </main>
  );
}
