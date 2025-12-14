import { Request, Response } from "express";
import prisma from "../prismaClient";

// ➕ ADD SWEET
export const addSweet = async (req: Request, res: Response) => {
  const { name, category, price, quantity } = req.body;

  const sweet = await prisma.sweet.create({
    data: { name, category, price, quantity }
  });

  res.status(201).json({
    message: "Sweet added successfully",
    sweet
  });
};

// 📄 GET ALL SWEETS
export const getAllSweets = async (_req: Request, res: Response) => {
  const sweets = await prisma.sweet.findMany();
  res.json(sweets);
};

// 🔍 SEARCH SWEETS (SQLite SAFE)
export const searchSweets = async (req: Request, res: Response) => {
  const { name, category, minPrice, maxPrice } = req.query;

  const sweets = await prisma.sweet.findMany({
    where: {
      ...(name && { name: { contains: String(name) } }),
      ...(category && { category: { contains: String(category) } }),
      ...(minPrice || maxPrice
        ? {
            price: {
              gte: minPrice ? Number(minPrice) : undefined,
              lte: maxPrice ? Number(maxPrice) : undefined
            }
          }
        : {})
    }
  });

  res.json(sweets);
};
// ✏️ UPDATE SWEET
export const updateSweet = async (req: Request, res: Response) => {
  try {
    const sweetId = Number(req.params.id);
    const { name, category, price, quantity } = req.body;

    const sweet = await prisma.sweet.findUnique({
      where: { id: sweetId }
    });

    if (!sweet) {
      return res.status(404).json({ message: "Sweet not found" });
    }

    const updatedSweet = await prisma.sweet.update({
      where: { id: sweetId },
      data: {
        name,
        category,
        price,
        quantity
      }
    });

    return res.json({
      message: "Sweet updated successfully",
      sweet: updatedSweet
    });
  } catch (error) {
    return res.status(500).json({ message: "Update failed" });
  }
};
// ❌ DELETE SWEET (ADMIN)
export const deleteSweet = async (req: Request, res: Response) => {
  try {
    const sweetId = Number(req.params.id);

    const sweet = await prisma.sweet.findUnique({
      where: { id: sweetId }
    });

    if (!sweet) {
      return res.status(404).json({ message: "Sweet not found" });
    }

    await prisma.sweet.delete({
      where: { id: sweetId }
    });

    return res.json({ message: "Sweet deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Delete failed" });
  }
};

// 📦 PURCHASE SWEET
export const purchaseSweet = async (req: Request, res: Response) => {
  try {
    const sweetId = Number(req.params.id);
    const { quantity } = req.body;

    if (!quantity || quantity <= 0) {
      return res.status(400).json({ message: "Invalid quantity" });
    }

    const sweet = await prisma.sweet.findUnique({
      where: { id: sweetId }
    });

    if (!sweet) {
      return res.status(404).json({ message: "Sweet not found" });
    }

    if (sweet.quantity < quantity) {
      return res.status(400).json({ message: "Not enough stock available" });
    }

    const updatedSweet = await prisma.sweet.update({
      where: { id: sweetId },
      data: {
        quantity: sweet.quantity - quantity
      }
    });

    return res.json({
      message: "Sweet purchased successfully",
      sweet: updatedSweet
    });
  } catch (error) {
    return res.status(500).json({ message: "Purchase failed" });
  }
};
// 🏗️ RESTOCK SWEET (ADMIN)
export const restockSweet = async (req: Request, res: Response) => {
  try {
    const sweetId = Number(req.params.id);
    const { quantity } = req.body;

    if (!quantity || quantity <= 0) {
      return res.status(400).json({ message: "Invalid quantity" });
    }

    const sweet = await prisma.sweet.findUnique({
      where: { id: sweetId }
    });

    if (!sweet) {
      return res.status(404).json({ message: "Sweet not found" });
    }

    const updatedSweet = await prisma.sweet.update({
      where: { id: sweetId },
      data: {
        quantity: sweet.quantity + quantity
      }
    });

    return res.json({
      message: "Sweet restocked successfully",
      sweet: updatedSweet
    });
  } catch (error) {
    return res.status(500).json({ message: "Restock failed" });
  }
};
