
import "dotenv/config";
import { PrismaClient, BookType } from "@prisma/client";

const prisma = new PrismaClient();
const googleBooksApiKey = process.env.GOOGLE_BOOKS_API_KEY?.trim();

interface GoogleBooksVolumeInfo {
  authors?: string[];
  description?: string;
  imageLinks?: {
    thumbnail?: string;
    smallThumbnail?: string;
  };
}

interface GoogleBooksResponse {
  items?: Array<{
    volumeInfo?: GoogleBooksVolumeInfo;
  }>;
}

async function findGoogleBooksVolume(query: string) {
  if (!googleBooksApiKey) {
    return null;
  }

  const params = new URLSearchParams({
    q: query,
    maxResults: "10",
    printType: "books",
    key: googleBooksApiKey,
  });
  const response = await fetch(
    `https://www.googleapis.com/books/v1/volumes?${params}`,
    { signal: AbortSignal.timeout(10000) },
  );

  if (!response.ok) {
    throw new Error(
      `Google Books lookup failed for "${query}" with status ${response.status}.`,
    );
  }

  const result = (await response.json()) as GoogleBooksResponse;
  const volume = result.items
    ?.map((item) => item.volumeInfo)
    .find((info) => info?.imageLinks?.thumbnail || info?.imageLinks?.smallThumbnail);

  return volume ?? null;
}

async function main() {
  console.log("Starting My Book Store database seeding...");
  if (!googleBooksApiKey) {
    console.warn(
      "GOOGLE_BOOKS_API_KEY is not set; new books will be created without Google Books covers.",
    );
  }

  // 1. Create categories
  const categoryData = [
    {
      name: "Orthodox Christian Books",
      slug: "orthodox-christian-books",
      description:
        "Books about Ethiopian Orthodox Tewahedo faith, spirituality, and tradition.",
    },
    {
      name: "Religious and Spiritual Books",
      slug: "religious-spiritual-books",
      description: "Books about faith, spiritual growth, and religious study.",
    },
    {
      name: "Education and Learning",
      slug: "education-learning",
      description: "Educational books and learning resources for students.",
    },
    {
      name: "Fiction and Literature",
      slug: "fiction-literature",
      description: "Novels, stories, and literary works.",
    },
    {
      name: "Technology and Programming",
      slug: "technology-programming",
      description: "Books about software development and technology.",
    },
  ];

  const categories = await Promise.all(
    categoryData.map((category) =>
      prisma.category.upsert({
        where: { slug: category.slug },
        update: {
          name: category.name,
          description: category.description,
        },
        create: category,
      }),
    ),
  );

  const categoryBySlug = new Map(
    categories.map((category) => [category.slug, category.id]),
  );

  // 2. Create sample books
  const books = [
    {
      title: "Introduction to Ethiopian Orthodox Christianity",
      slug: "introduction-ethiopian-orthodox-christianity",
      author: "My Book Store Editorial Team",
      description:
        "An introductory learning resource about Ethiopian Orthodox Christian traditions, worship, and spiritual life.",
      categorySlug: "orthodox-christian-books",
      bookType: BookType.BOTH,
      digitalPrice: "150.00",
      physicalPrice: "350.00",
      stockQuantity: 20,
      language: "en",
      googleBooksQuery: "intitle:Ethiopian Orthodox Christianity",
    },
    {
      title: "Foundations of Spiritual Growth",
      slug: "foundations-of-spiritual-growth",
      author: "My Book Store Editorial Team",
      description:
        "A sample resource for readers interested in spiritual reflection and personal growth.",
      categorySlug: "religious-spiritual-books",
      bookType: BookType.DIGITAL,
      digitalPrice: "120.00",
      physicalPrice: null,
      stockQuantity: 0,
      language: "en",
      googleBooksQuery: "intitle:Foundations of Spiritual Growth",
    },
    {
      title: "Study Skills for Secondary School Students",
      slug: "study-skills-secondary-school",
      author: "My Book Store Editorial Team",
      description:
        "A sample educational resource covering study planning, revision, and effective learning habits.",
      categorySlug: "education-learning",
      bookType: BookType.BOTH,
      digitalPrice: "100.00",
      physicalPrice: "250.00",
      stockQuantity: 30,
      language: "en",
      googleBooksQuery: "intitle:Study Skills Secondary School Students",
    },
    {
      title: "The Art of Storytelling",
      slug: "the-art-of-storytelling",
      author: "My Book Store Editorial Team",
      description:
        "A sample literature title exploring storytelling, imagination, and creative writing.",
      categorySlug: "fiction-literature",
      bookType: BookType.PHYSICAL,
      digitalPrice: null,
      physicalPrice: "280.00",
      stockQuantity: 15,
      language: "en",
      googleBooksQuery: "intitle:The Art of Storytelling",
    },
    {
      title: "Web Development Fundamentals",
      slug: "web-development-fundamentals",
      author: "My Book Store Editorial Team",
      description:
        "A sample beginner resource covering web development concepts and modern application architecture.",
      categorySlug: "technology-programming",
      bookType: BookType.BOTH,
      digitalPrice: "200.00",
      physicalPrice: "450.00",
      stockQuantity: 12,
      language: "en",
      googleBooksQuery: "intitle:Web Development Fundamentals",
    },
    {
      title: "Ethiopian Orthodox Tewahedo Bible (Amharic)",
      slug: "ethiopian-orthodox-bible-amharic",
      author: "Ethiopian Orthodox Tewahedo Church",
      description:
        "The Ethiopian Orthodox Tewahedo Bible in Amharic, for readers and worshippers.",
      categorySlug: "orthodox-christian-books",
      bookType: BookType.PHYSICAL,
      digitalPrice: null,
      physicalPrice: "200.00",
      stockQuantity: 20,
      language: "am",
      googleBooksQuery: "Bible Ethiopian Orthodox Tewahedo Amharic",
    },
    {
      title: "Ethiopian Orthodox Tewahedo Bible (English)",
      slug: "ethiopian-orthodox-bible-english",
      author: "Ethiopian Orthodox Tewahedo Church",
      description:
        "The Ethiopian Orthodox Tewahedo Bible in English, for readers and worshippers.",
      categorySlug: "orthodox-christian-books",
      bookType: BookType.PHYSICAL,
      digitalPrice: null,
      physicalPrice: "409.00",
      stockQuantity: 20,
      language: "en",
      googleBooksQuery: "Bible Ethiopian Orthodox Tewahedo English",
    },
  ];

  for (const book of books) {
    const categoryId = categoryBySlug.get(book.categorySlug);

    if (!categoryId) {
      throw new Error(`Category not found: ${book.categorySlug}`);
    }

    const googleBook = await findGoogleBooksVolume(book.googleBooksQuery);
    const coverImage =
      googleBook?.imageLinks?.thumbnail ??
      googleBook?.imageLinks?.smallThumbnail;
    const normalizedCoverImage = coverImage?.replace(/^http:/, "https:");
    const author = googleBook?.authors?.join(", ") || book.author;
    const description = googleBook?.description || book.description;

    if (googleBooksApiKey && !normalizedCoverImage) {
      console.warn(
        `Google Books did not return a cover for "${book.title}".`,
      );
    }

    await prisma.book.upsert({
      where: { slug: book.slug },
      update: {
        title: book.title,
        author,
        description,
        categoryId,
        bookType: book.bookType,
        digitalPrice: book.digitalPrice,
        physicalPrice: book.physicalPrice,
        stockQuantity: book.stockQuantity,
        language: book.language,
        isPublished: true,
        ...(normalizedCoverImage ? { coverImage: normalizedCoverImage } : {}),
      },
      create: {
        title: book.title,
        slug: book.slug,
        author,
        description,
        categoryId,
        bookType: book.bookType,
        digitalPrice: book.digitalPrice,
        physicalPrice: book.physicalPrice,
        stockQuantity: book.stockQuantity,
        language: book.language,
        isPublished: true,
        ...(normalizedCoverImage ? { coverImage: normalizedCoverImage } : {}),
      },
    });
  }

  console.log(`Created or updated ${categories.length} categories.`);
  console.log(`Created or updated ${books.length} books.`);
  console.log("Database seeding completed successfully.");
}

main()
  .catch((error) => {
    console.error("Database seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
