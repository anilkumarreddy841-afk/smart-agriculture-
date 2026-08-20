import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  addDoc,
  updateDoc,
  query,
  where,
  orderBy,
  arrayUnion,
  arrayRemove,
  increment,
} from 'firebase/firestore'
import { db } from '../firebase'
import { INITIAL_EXPERTS, INITIAL_COMMUNITY_POSTS, seedFirestoreDatabase } from './seedDatabase'

// --- EXPERTS ---
export async function getExperts() {
  try {
    const expertsRef = collection(db, 'experts')
    const snapshot = await getDocs(expertsRef)

    if (snapshot.empty) {
      // Seed initial data automatically if empty
      await seedFirestoreDatabase()
      const reSnap = await getDocs(expertsRef)
      if (!reSnap.empty) {
        return reSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
      }
      return INITIAL_EXPERTS
    }

    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Firestore error fetching experts, falling back to local dataset:', error)
    return INITIAL_EXPERTS
  }
}

export async function getExpertById(expertId) {
  try {
    if (!expertId) return null
    const docRef = doc(db, 'experts', String(expertId))
    const snap = await getDoc(docRef)
    if (snap.exists()) {
      return { id: snap.id, ...snap.data() }
    }

    // Try finding in initial list fallback if docId mismatch
    const fallback = INITIAL_EXPERTS.find(
      (e) => String(e.id) === String(expertId) || e.id === `expert-${expertId}`
    )
    return fallback || INITIAL_EXPERTS[0]
  } catch (error) {
    console.error('Error fetching expert by ID:', error)
    const fallback = INITIAL_EXPERTS.find(
      (e) => String(e.id) === String(expertId) || e.id === `expert-${expertId}`
    )
    return fallback || INITIAL_EXPERTS[0]
  }
}

// --- BOOKINGS & CONSULTATIONS ---
export async function createBooking(bookingData) {
  try {
    const bookingsRef = collection(db, 'bookings')
    const payload = {
      ...bookingData,
      status: bookingData.status || 'Pending',
      createdAt: new Date().toISOString(),
    }
    const docRef = await addDoc(bookingsRef, payload)
    return { id: docRef.id, ...payload }
  } catch (error) {
    console.error('Error creating booking in Firestore:', error)
    throw error
  }
}

export async function getUserBookings(userId) {
  try {
    if (!userId) return []
    const bookingsRef = collection(db, 'bookings')
    const q = query(bookingsRef, where('farmerId', '==', userId))
    const snap = await getDocs(q)
    return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Error fetching user bookings:', error)
    return []
  }
}

export async function getExpertBookings(expertId) {
  try {
    const bookingsRef = collection(db, 'bookings')
    let snap
    if (expertId) {
      const q = query(bookingsRef, where('expertId', '==', String(expertId)))
      snap = await getDocs(q)
    } else {
      snap = await getDocs(bookingsRef)
    }
    return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Error fetching expert bookings:', error)
    return []
  }
}

export async function updateBookingStatus(bookingId, status) {
  try {
    const bookingRef = doc(db, 'bookings', bookingId)
    await updateDoc(bookingRef, {
      status,
      updatedAt: new Date().toISOString(),
    })
    return { success: true }
  } catch (error) {
    console.error('Error updating booking status:', error)
    return { error }
  }
}

// --- DISEASE SCANS & REPORTS ---
export async function saveDiseaseScan(scanData) {
  try {
    const scansRef = collection(db, 'diseaseScans')
    const payload = {
      ...scanData,
      scannedAt: new Date().toISOString(),
    }
    const docRef = await addDoc(scansRef, payload)
    return { id: docRef.id, ...payload }
  } catch (error) {
    console.error('Error saving disease scan to Firestore:', error)
    throw error
  }
}

export async function getUserDiseaseScans(userId) {
  try {
    if (!userId) return []
    const scansRef = collection(db, 'diseaseScans')
    const q = query(scansRef, where('userId', '==', userId))
    const snap = await getDocs(q)
    return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Error fetching user disease scans:', error)
    return []
  }
}

// --- COMMUNITY POSTS & REPLIES ---
export async function getCommunityPosts() {
  try {
    const postsRef = collection(db, 'communityPosts')
    const snap = await getDocs(postsRef)

    if (snap.empty) {
      await seedFirestoreDatabase()
      const reSnap = await getDocs(postsRef)
      if (!reSnap.empty) {
        return reSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
      }
      return INITIAL_COMMUNITY_POSTS
    }

    return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Error fetching community posts, using fallback:', error)
    return INITIAL_COMMUNITY_POSTS
  }
}

export async function createCommunityPost(postData) {
  try {
    const postsRef = collection(db, 'communityPosts')
    const payload = {
      ...postData,
      upvotes: 0,
      upvotedBy: [],
      repliesCount: 0,
      replies: [],
      createdAt: new Date().toISOString(),
    }
    const docRef = await addDoc(postsRef, payload)
    return { id: docRef.id, ...payload }
  } catch (error) {
    console.error('Error creating community post:', error)
    throw error
  }
}

export async function upvotePost(postId, userId) {
  try {
    if (!postId) return null
    const postRef = doc(db, 'communityPosts', postId)
    const postSnap = await getDoc(postRef)

    if (postSnap.exists()) {
      const data = postSnap.data()
      const upvotedBy = data.upvotedBy || []
      const hasUpvoted = userId && upvotedBy.includes(userId)

      if (hasUpvoted) {
        await updateDoc(postRef, {
          upvotes: increment(-1),
          upvotedBy: arrayRemove(userId),
        })
      } else if (userId) {
        await updateDoc(postRef, {
          upvotes: increment(1),
          upvotedBy: arrayUnion(userId),
        })
      } else {
        await updateDoc(postRef, {
          upvotes: increment(1),
        })
      }
      return true
    }
    return false
  } catch (error) {
    console.error('Error toggling upvote on post:', error)
    return false
  }
}

export async function addReplyToPost(postId, replyData) {
  try {
    const postRef = doc(db, 'communityPosts', postId)
    const reply = {
      ...replyData,
      createdAt: new Date().toISOString(),
    }
    await updateDoc(postRef, {
      replies: arrayUnion(reply),
      repliesCount: increment(1),
    })
    return reply
  } catch (error) {
    console.error('Error adding reply to post:', error)
    throw error
  }
}
