"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/session";
import * as todos from "@/lib/todos";
import { itemTextSchema, listNameSchema, objectIdSchema } from "@/lib/validation";

export type FormState = { error?: string; ok?: boolean };

const NOT_FOUND = "That list or item no longer exists.";

function parseId(value: FormDataEntryValue | null): string | null {
  const parsed = objectIdSchema.safeParse(value);
  return parsed.success ? parsed.data : null;
}

export async function createListAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const name = listNameSchema.safeParse(formData.get("name"));
  if (!name.success) return { error: name.error.issues[0].message };
  await todos.createList(user.id, name.data);
  revalidatePath("/lists");
  return { ok: true };
}

export async function renameListAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const listId = parseId(formData.get("listId"));
  const name = listNameSchema.safeParse(formData.get("name"));
  if (!listId) return { error: NOT_FOUND };
  if (!name.success) return { error: name.error.issues[0].message };
  if (!(await todos.renameList(user.id, listId, name.data))) return { error: NOT_FOUND };
  revalidatePath("/lists");
  revalidatePath(`/lists/${listId}`);
  return { ok: true };
}

export async function deleteListAction(formData: FormData): Promise<void> {
  const user = await requireUser();
  const listId = parseId(formData.get("listId"));
  if (listId) await todos.deleteList(user.id, listId);
  revalidatePath("/lists");
  if (formData.get("redirect") === "true") redirect("/lists");
}

export async function addItemAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const listId = parseId(formData.get("listId"));
  const text = itemTextSchema.safeParse(formData.get("text"));
  if (!listId) return { error: NOT_FOUND };
  if (!text.success) return { error: text.error.issues[0].message };
  if (!(await todos.addItem(user.id, listId, text.data))) return { error: NOT_FOUND };
  revalidatePath(`/lists/${listId}`);
  revalidatePath("/lists");
  return { ok: true };
}

export async function editItemAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const listId = parseId(formData.get("listId"));
  const itemId = parseId(formData.get("itemId"));
  const text = itemTextSchema.safeParse(formData.get("text"));
  if (!listId || !itemId) return { error: NOT_FOUND };
  if (!text.success) return { error: text.error.issues[0].message };
  if (!(await todos.editItem(user.id, itemId, text.data))) return { error: NOT_FOUND };
  revalidatePath(`/lists/${listId}`);
  return { ok: true };
}

export async function toggleItemAction(formData: FormData): Promise<void> {
  const user = await requireUser();
  const listId = parseId(formData.get("listId"));
  const itemId = parseId(formData.get("itemId"));
  if (!listId || !itemId) return;
  await todos.setItemDone(user.id, itemId, formData.get("done") === "true");
  revalidatePath(`/lists/${listId}`);
  revalidatePath("/lists");
}

export async function deleteItemAction(formData: FormData): Promise<void> {
  const user = await requireUser();
  const listId = parseId(formData.get("listId"));
  const itemId = parseId(formData.get("itemId"));
  if (!listId || !itemId) return;
  await todos.deleteItem(user.id, itemId);
  revalidatePath(`/lists/${listId}`);
  revalidatePath("/lists");
}
