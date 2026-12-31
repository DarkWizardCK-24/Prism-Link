import { addDoc, deleteDoc, onSnapshot, orderBy, query, updateDoc, writeBatch, type Unsubscribe } from "firebase/firestore";
import { db } from "../firebase";
import type { ItemFields, ItemKind, LinkItem } from "../types";
import { linkRef, linksCol, toLink } from "./refs";

export function subscribeLinks(uid: string, onData: (links: LinkItem[]) => void, onError: () => void): Unsubscribe {
  return onSnapshot(query(linksCol(uid), orderBy("order")), (snap) => onData(snap.docs.map((d) => toLink(d.id, d.data()))), onError);
}

export type NewItem = ItemFields & { kind: ItemKind; groupId: string | null; order: number };

export async function addLink(uid: string, data: NewItem) {
  const item: Omit<LinkItem, "id"> = { ...data, active: true, clicks: 0, createdAt: Date.now() };
  await addDoc(linksCol(uid), item);
}

export async function updateLink(uid: string, id: string, edit: Partial<ItemFields & Pick<LinkItem, "active">>) {
  await updateDoc(linkRef(uid, id), edit);
}

export async function deleteLink(uid: string, id: string) {
  await deleteDoc(linkRef(uid, id));
}

export type Position = Pick<LinkItem, "id" | "order" | "groupId">;

/** Persists a drag-and-drop result: new order and parent group for every item that moved. */
export async function moveItems(uid: string, positions: Position[]) {
  const batch = writeBatch(db);
  positions.forEach(({ id, order, groupId }) => batch.update(linkRef(uid, id), { order, groupId }));
  await batch.commit();
}

/** Deletes a group but keeps its links, which return to the top level where the group used to be. */
export async function deleteGroup(uid: string, group: LinkItem, children: LinkItem[]) {
  const batch = writeBatch(db);
  children.forEach((child, i) =>
    batch.update(linkRef(uid, child.id), { groupId: null, order: group.order + (i + 1) / (children.length + 1) }),
  );
  batch.delete(linkRef(uid, group.id));
  await batch.commit();
}
