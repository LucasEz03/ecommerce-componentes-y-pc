import { collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore'
import { db } from '../firebase/config'

const productsRef = collection(db, 'products')

export const getProducts = async (categoryId) => {
    const q = categoryId ? query(productsRef, where('category', '==', categoryId)) : productsRef
    const snapshot = await getDocs(q)

    return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }))
}

    export const getProductById = async (id) => {
    const snapshot = await getDoc(doc(db, 'products', id))

    if (!snapshot.exists()) return null

    return { id: snapshot.id, ...snapshot.data() }
}