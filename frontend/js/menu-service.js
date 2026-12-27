// Firestore data layer for 4 Taste Restaurant menu and orders

import {
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  serverTimestamp,
  writeBatch,
  getDocs
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

import { db, MENU_COLLECTION, ORDERS_COLLECTION } from "./firebase-config.js";
import { DEFAULT_MENU_ITEMS } from "./default-menu.js";

const menuCol = collection(db, MENU_COLLECTION);
const ordersCol = collection(db, ORDERS_COLLECTION);

/**
 * Subscribe to real-time menu updates from Firestore.
 */
export function subscribeToMenu(onData, onError) {
  const q = query(menuCol, orderBy("sortOrder", "asc"));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data()
      }));
      onData(items);
    },
    (error) => {
      if (error.code === "failed-precondition") {
        return onSnapshot(
          menuCol,
          (snap) => {
            const items = snap.docs
              .map((d) => ({ id: d.id, ...d.data() }))
              .sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999));
            onData(items);
          },
          onError
        );
      }
      if (onError) onError(error);
    }
  );
}

/**
 * Create a new menu item in Firestore.
 */
export async function addMenuItem(item) {
  const docRef = await addDoc(menuCol, {
    name: item.name.trim(),
    category: item.category,
    price: Number(item.price),
    description: item.description.trim(),
    imageUrl:
      (item.imageUrl || "").trim() ||
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
    tags: Array.isArray(item.tags) ? item.tags : [],
    available: item.available !== false,
    calories: item.calories ? Number(item.calories) : null,
    prepTime: item.prepTime ? item.prepTime.trim() : "15 min",
    sortOrder: Number(item.sortOrder ?? Date.now()),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
  return docRef.id;
}

/**
 * Update an existing menu item in Firestore.
 */
export async function updateMenuItem(id, updates) {
  const ref = doc(db, MENU_COLLECTION, id);
  await updateDoc(ref, {
    ...updates,
    updatedAt: serverTimestamp()
  });
}

/**
 * Toggle availability of a dish.
 */
export async function toggleDishAvailability(id, nextAvailable) {
  const ref = doc(db, MENU_COLLECTION, id);
  await updateDoc(ref, {
    available: Boolean(nextAvailable),
    updatedAt: serverTimestamp()
  });
}

/**
 * Delete a menu item from Firestore.
 */
export async function deleteMenuItem(id) {
  const ref = doc(db, MENU_COLLECTION, id);
  await deleteDoc(ref);
}

/**
 * Seed the default 4 Taste Restaurant dishes (Burger, Doner, Pizza, Sides, Drinks, Salads, Lasagna) into Firestore.
 * When `replace` is true, existing menu items are cleared first.
 */
export async function seedDefaultMenu({ replace = false } = {}) {
  const existing = await getDocs(menuCol);
  if (!existing.empty && !replace) {
    throw new Error("Firestore already has menu items. Use 'Replace with Default Menu' in the Admin Dashboard to reset.");
  }

  const batch = writeBatch(db);
  if (replace && !existing.empty) {
    existing.docs.forEach((d) => batch.delete(d.ref));
  }

  DEFAULT_MENU_ITEMS.forEach((item) => {
    const ref = doc(menuCol);
    batch.set(ref, {
      ...item,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  });

  await batch.commit();
  return DEFAULT_MENU_ITEMS.length;
}

/**
 * Submit a customer order to the Firestore `orders` collection.
 */
export async function submitOrder(orderPayload) {
  const docRef = await addDoc(ordersCol, {
    customerName: orderPayload.customerName.trim(),
    tableOrPhone: orderPayload.tableOrPhone.trim(),
    orderType: orderPayload.orderType, // "Dine-in" | "Takeaway" | "Delivery"
    notes: (orderPayload.notes || "").trim(),
    items: orderPayload.items.map((item) => ({
      id: item.id,
      name: item.name,
      price: Number(item.price),
      quantity: Number(item.quantity)
    })),
    subtotal: Number(orderPayload.subtotal),
    status: "pending",
    createdAt: serverTimestamp()
  });
  return docRef.id;
}

/**
 * Subscribe to live customer orders from Firestore (newest first).
 */
export function subscribeToOrders(onData, onError) {
  const q = query(ordersCol, orderBy("createdAt", "desc"));
  return onSnapshot(
    q,
    (snapshot) => {
      const orders = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data()
      }));
      onData(orders);
    },
    (error) => {
      if (error.code === "failed-precondition") {
        return onSnapshot(
          ordersCol,
          (snap) => {
            const orders = snap.docs
              .map((d) => ({ id: d.id, ...d.data() }))
              .sort((a, b) => (b.createdAt?.seconds ?? 0) - (a.createdAt?.seconds ?? 0));
            onData(orders);
          },
          onError
        );
      }
      if (onError) onError(error);
    }
  );
}

/**
 * Update the status of an order ("pending" | "preparing" | "ready" | "completed").
 */
export async function updateOrderStatus(orderId, status) {
  const ref = doc(db, ORDERS_COLLECTION, orderId);
  await updateDoc(ref, {
    status,
    updatedAt: serverTimestamp()
  });
}

/**
 * Delete an order from Firestore.
 */
export async function deleteOrder(orderId) {
  const ref = doc(db, ORDERS_COLLECTION, orderId);
  await deleteDoc(ref);
}
