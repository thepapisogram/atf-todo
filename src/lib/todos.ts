import "server-only";
import { ObjectId } from "mongodb";
import { db, ensureIndexes } from "./db";

/*
 * Every query in this file filters by the signed-in user's id, so one user can never
 * read or change another user's lists or items, even with a guessed id.
 */

type ListDoc = {
  _id: ObjectId;
  userId: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
};

type ItemDoc = {
  _id: ObjectId;
  listId: ObjectId;
  userId: string;
  text: string;
  done: boolean;
  completedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

export type ListSummary = { id: string; name: string; openCount: number; totalCount: number };
export type Item = { id: string; text: string; done: boolean };

const lists = () => db.collection<ListDoc>("lists");
const items = () => db.collection<ItemDoc>("items");

export async function getLists(userId: string): Promise<ListSummary[]> {
  await ensureIndexes();
  const [userLists, counts] = await Promise.all([
    lists().find({ userId }).sort({ createdAt: -1 }).toArray(),
    items()
      .aggregate<{ _id: ObjectId; open: number; total: number }>([
        { $match: { userId } },
        {
          $group: {
            _id: "$listId",
            open: { $sum: { $cond: ["$done", 0, 1] } },
            total: { $sum: 1 },
          },
        },
      ])
      .toArray(),
  ]);
  const byList = new Map(counts.map((c) => [c._id.toHexString(), c]));
  return userLists.map((list) => {
    const count = byList.get(list._id.toHexString());
    return {
      id: list._id.toHexString(),
      name: list.name,
      openCount: count?.open ?? 0,
      totalCount: count?.total ?? 0,
    };
  });
}

export async function getList(userId: string, listId: string) {
  const list = await lists().findOne({ _id: new ObjectId(listId), userId });
  if (!list) return null;
  const listItems = await items()
    .find({ listId: list._id, userId })
    .sort({ done: 1, createdAt: 1 })
    .toArray();
  return {
    id: list._id.toHexString(),
    name: list.name,
    items: listItems.map<Item>((item) => ({
      id: item._id.toHexString(),
      text: item.text,
      done: item.done,
    })),
  };
}

export async function createList(userId: string, name: string): Promise<string> {
  await ensureIndexes();
  const now = new Date();
  const result = await lists().insertOne({
    _id: new ObjectId(),
    userId,
    name,
    createdAt: now,
    updatedAt: now,
  });
  return result.insertedId.toHexString();
}

export async function renameList(userId: string, listId: string, name: string): Promise<boolean> {
  const result = await lists().updateOne(
    { _id: new ObjectId(listId), userId },
    { $set: { name, updatedAt: new Date() } },
  );
  return result.matchedCount === 1;
}

export async function deleteList(userId: string, listId: string): Promise<boolean> {
  const _id = new ObjectId(listId);
  const result = await lists().deleteOne({ _id, userId });
  if (result.deletedCount !== 1) return false;
  await items().deleteMany({ listId: _id, userId });
  return true;
}

async function ownsList(userId: string, listId: ObjectId): Promise<boolean> {
  return (await lists().countDocuments({ _id: listId, userId }, { limit: 1 })) === 1;
}

export async function addItem(userId: string, listId: string, text: string): Promise<boolean> {
  const listObjectId = new ObjectId(listId);
  if (!(await ownsList(userId, listObjectId))) return false;
  const now = new Date();
  await items().insertOne({
    _id: new ObjectId(),
    listId: listObjectId,
    userId,
    text,
    done: false,
    completedAt: null,
    createdAt: now,
    updatedAt: now,
  });
  return true;
}

export async function editItem(userId: string, itemId: string, text: string): Promise<boolean> {
  const result = await items().updateOne(
    { _id: new ObjectId(itemId), userId },
    { $set: { text, updatedAt: new Date() } },
  );
  return result.matchedCount === 1;
}

export async function setItemDone(userId: string, itemId: string, done: boolean): Promise<boolean> {
  const now = new Date();
  const result = await items().updateOne(
    { _id: new ObjectId(itemId), userId },
    { $set: { done, completedAt: done ? now : null, updatedAt: now } },
  );
  return result.matchedCount === 1;
}

export async function deleteItem(userId: string, itemId: string): Promise<boolean> {
  const result = await items().deleteOne({ _id: new ObjectId(itemId), userId });
  return result.deletedCount === 1;
}
