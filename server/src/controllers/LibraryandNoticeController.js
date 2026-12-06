import Notice from "../models/notice.js";
import LibraryItem from "../models/library.js";
import { getPagination } from "../utilis/getpagination.js";

export const fetchNotices = async (req, res) => {
  const { page, limit, skip } = getPagination(req.query, 1);

  const [notices, total] = await Promise.all([
    Notice.find({})
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    Notice.countDocuments({}),
  ]);

  return res.status(200).json({
    success: true,
    data: notices,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
    message: "Notices fetched successfully",
  });
};

const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

export const fetchLibraryItems = async (req, res) => {
  const { page, limit, skip } = getPagination(req.query, 10);

  const { tag, search, sort } = req.query;

  const filter = {};

  if (tag) {
    filter.tags = tag.trim().toLowerCase();
  }

  if (search && search.trim()) {
    const safeSearch = escapeRegex(search.trim());

    filter.$or = [
      { title: { $regex: safeSearch, $options: "i" } },
      { description: { $regex: safeSearch, $options: "i" } },
      { tags: { $regex: safeSearch, $options: "i" } },
    ];
  }

  let sortOption = {
    order: 1,
    createdAt: 1,
  };

  if (sort === "newest") {
    sortOption = {
      createdAt: -1,
    };
  }

  if (sort === "title") {
    sortOption = {
      title: 1,
    };
  }

  const [items, total] = await Promise.all([
    LibraryItem.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(limit),

    LibraryItem.countDocuments(filter),
  ]);

  return res.status(200).json({
    success: true,
    data: items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      hasNextPage: page * limit < total,
    },
    message: "Library items fetched successfully",
  });
};