import type { Express } from "express";
import type { Server } from "http";
import { setupAuth } from "./auth";
import { storage } from "./storage";
import { api, checkoutSchema } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Authentication
  setupAuth(app);

  // Products
  app.get(api.products.list.path, async (req, res) => {
    const category = typeof req.query.category === 'string' ? req.query.category : undefined;
    const products = await storage.getProducts(category);
    res.json(products);
  });

  app.get(api.products.get.path, async (req, res) => {
    const product = await storage.getProduct(Number(req.params.id));
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  });

  app.post(api.products.create.path, async (req, res) => {
    if (!req.isAuthenticated() || req.user?.role !== "admin") {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const input = api.products.create.input.parse(req.body);
    const product = await storage.createProduct(input);
    res.status(201).json(product);
  });

  app.put(api.products.update.path, async (req, res) => {
    if (!req.isAuthenticated() || req.user?.role !== "admin") {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const input = api.products.update.input.parse(req.body);
    const product = await storage.updateProduct(Number(req.params.id), input);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  });

  app.delete(api.products.delete.path, async (req, res) => {
    if (!req.isAuthenticated() || req.user?.role !== "admin") {
      return res.status(401).json({ message: "Unauthorized" });
    }
    await storage.deleteProduct(Number(req.params.id));
    res.sendStatus(204);
  });

  // Services
  app.get(api.services.list.path, async (req, res) => {
    const services = await storage.getServices();
    res.json(services);
  });

  // Orders
  app.post(api.orders.create.path, async (req, res) => {
    const input = checkoutSchema.parse(req.body);
    let total = 0;
    const orderItemsData = [];

    for (const item of input.items) {
      const product = await storage.getProduct(item.productId);
      if (product) {
        const itemTotal = Number(product.price) * item.quantity;
        total += itemTotal;
        orderItemsData.push({
          productId: item.productId,
          quantity: item.quantity,
          price: product.price // Store historical price
        });
      }
    }

    const order = await storage.createOrder({
      userId: req.user?.id || input.userId || null,
      total: total.toString(), // Decimal as string
      status: 'pending'
    }, orderItemsData);

    res.status(201).json(order);
  });

  app.get(api.orders.list.path, async (req, res) => {
    if (!req.isAuthenticated()) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    // Admin sees all, User sees theirs
    const userId = req.user.role === "admin" ? undefined : req.user.id;
    const orders = await storage.getOrders(userId);
    res.json(orders);
  });

  // Bookings
  app.post(api.bookings.create.path, async (req, res) => {
    const input = api.bookings.create.input.parse(req.body);
    const booking = await storage.createBooking({
      ...input,
      userId: req.user?.id || null // Optional linking if logged in
    });
    res.status(201).json(booking);
  });

  app.get(api.bookings.list.path, async (req, res) => {
    if (!req.isAuthenticated()) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const userId = req.user.role === "admin" ? undefined : req.user.id;
    const bookings = await storage.getBookings(userId);
    res.json(bookings);
  });

  // Contacts
  app.post(api.contacts.create.path, async (req, res) => {
    const input = api.contacts.create.input.parse(req.body);
    const contact = await storage.createContact(input);
    res.status(201).json(contact);
  });

  // Users (Admin only)
  app.get(api.users.list.path, async (req, res) => {
    if (!req.isAuthenticated() || req.user.role !== "admin") {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const users = await storage.getAllUsers();
    res.json(users);
  });

  // Initial Data Seeding
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const products = await storage.getProducts();
  if (products.length === 0) {
    // Seed Products
    const seedProducts = [
      { name: "Ração Premium Cães", description: "Ração de alta qualidade para cães adultos.", category: "Ração", price: "120.00", imageUrl: "https://images.unsplash.com/photo-1585499193151-0f50d54c4e5d?w=800&q=80" },
      { name: "Brinquedo Osso de Borracha", description: "Resistente e divertido.", category: "Brinquedos", price: "25.90", imageUrl: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=800&q=80" },
      { name: "Shampoo Hipoalergênico", description: "Para peles sensíveis.", category: "Higiene", price: "45.00", imageUrl: "https://images.unsplash.com/photo-1583947581924-860bda6a26df?w=800&q=80" },
      { name: "Coleira de Couro", description: "Elegante e durável.", category: "Acessórios", price: "55.50", imageUrl: "https://images.unsplash.com/photo-1597843786271-105124152c91?w=800&q=80" },
      { name: "Arranhador para Gatos", description: "Proteja seus móveis.", category: "Brinquedos", price: "150.00", imageUrl: "https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=800&q=80" }
    ];
    for (const p of seedProducts) {
      await storage.createProduct(p as any);
    }
  }

  const services = await storage.getServices();
  if (services.length === 0) {
    // Seed Services
    const seedServices = [
      { name: "Banho", description: "Banho completo com produtos premium.", price: "50.00", imageUrl: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=800&q=80" },
      { name: "Tosa", description: "Tosa higiênica ou estilizada.", price: "70.00", imageUrl: "https://images.unsplash.com/photo-1598965402089-897ce52e8355?w=800&q=80" },
      { name: "Consulta Veterinária", description: "Atendimento clínico geral.", price: "120.00", imageUrl: "https://images.unsplash.com/photo-1628009368231-7603358486cf?w=800&q=80" },
      { name: "Vacinação", description: "Vacinas essenciais para seu pet.", price: "80.00", imageUrl: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=800&q=80" }
    ];
    for (const s of seedServices) {
      await storage.createService(s as any);
    }
  }
}
