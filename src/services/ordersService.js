import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase/config'

export const createOrder = async ({ user, buyer, cart, total }) => {
    const order = {
        userId: user.uid,
        userEmail: user.email,
        buyer: {
        fullName: buyer.fullName.trim(),
        phone: buyer.phone.trim(),
        address: buyer.address.trim(),
        city: buyer.city.trim(),
        notes: buyer.notes.trim(),
        },
        items: cart.map(({ id, name, price, quantity }) => ({ id, name, price, quantity })),
        total,
        createdAt: serverTimestamp(),
    }

    const docRef = await addDoc(collection(db, 'orders'), order)
    return docRef.id
}