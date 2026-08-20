import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    sendPasswordResetEmail,
    sendEmailVerification,
    signInWithPopup,
    onAuthStateChanged,
    updateProfile,
} from 'firebase/auth'
import {
    doc,
    setDoc,
    getDoc,
    updateDoc,
} from 'firebase/firestore'
import { auth, db, googleProvider } from '../firebase'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext()

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    // Fetch user profile from Firestore
    const fetchProfile = useCallback(async (userId) => {
        try {
            const docSnap = await getDoc(doc(db, 'users', userId))
            if (docSnap.exists()) {
                setProfile(docSnap.data())
            } else {
                setProfile(null)
            }
        } catch (error) {
            console.error('Error fetching profile:', error)
            setProfile(null)
        }
    }, [])

    // Listen for auth state changes
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            try {
                if (firebaseUser) {
                    setUser(firebaseUser)
                    await fetchProfile(firebaseUser.uid)
                } else {
                    setUser(null)
                    setProfile(null)
                }
            } catch (error) {
                console.error('Error in auth state change:', error)
            } finally {
                setLoading(false)
            }
        })

        return () => unsubscribe()
    }, [fetchProfile])

    // Sign up with email and password
    const signUp = async (formData) => {
        const { email, password, fullName, phone, location, role } = formData

        try {
            // Create the user in Firebase Auth
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            )
            const firebaseUser = userCredential.user

            // Update the user's display name
            await updateProfile(firebaseUser, {
                displayName: fullName,
            })

            // Send email verification
            await sendEmailVerification(firebaseUser)

            // Create the user profile in Firestore
            await setDoc(doc(db, 'users', firebaseUser.uid), {
                uid: firebaseUser.uid,
                email: firebaseUser.email,
                fullName,
                phone,
                location,
                role,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            })

            return { data: userCredential }
        } catch (error) {
            console.error('Sign up error:', error)
            return { error }
        }
    }

    // Sign in with email and password
    const signIn = async (email, password) => {
        try {
            const userCredential = await signInWithEmailAndPassword(
                auth,
                email,
                password
            )
            const firebaseUser = userCredential.user

            // Fetch profile after successful login
            await fetchProfile(firebaseUser.uid)

            return { data: userCredential }
        } catch (error) {
            console.error('Sign in error:', error)
            return { error }
        }
    }

    // Sign in with Google
    const signInWithGoogle = async () => {
        try {
            const result = await signInWithPopup(auth, googleProvider)
            const firebaseUser = result.user

            // Check if profile exists; if not, create one
            const docSnap = await getDoc(doc(db, 'users', firebaseUser.uid))
            if (!docSnap.exists()) {
                await setDoc(doc(db, 'users', firebaseUser.uid), {
                    uid: firebaseUser.uid,
                    email: firebaseUser.email,
                    fullName: firebaseUser.displayName || '',
                    phone: firebaseUser.phoneNumber || '',
                    location: '',
                    role: 'farmer',
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                })
            }

            await fetchProfile(firebaseUser.uid)

            return { data: result }
        } catch (error) {
            console.error('Google sign in error:', error)
            return { error }
        }
    }

    // Sign out
    const signOutUser = async () => {
        try {
            await signOut(auth)
            setUser(null)
            setProfile(null)
            navigate('/')
            return { success: true }
        } catch (error) {
            console.error('Sign out error:', error)
            return { error }
        }
    }

    // Reset password
    const resetPassword = async (email) => {
        try {
            await sendPasswordResetEmail(auth, email, {
                url: `${window.location.origin}/reset-password`,
                handleCodeInApp: true,
            })
            return { success: true }
        } catch (error) {
            console.error('Password reset error:', error)
            return { error }
        }
    }

    // Update user profile
    const updateUserProfile = async (updates) => {
        try {
            if (!user) return { error: new Error('No user logged in') }

            // Update Firebase Auth profile
            if (updates.fullName) {
                await updateProfile(user, {
                    displayName: updates.fullName,
                })
            }

            // Update Firestore profile
            const userRef = doc(db, 'users', user.uid)
            await updateDoc(userRef, {
                ...updates,
                updatedAt: new Date().toISOString(),
            })

            // Refresh profile
            await fetchProfile(user.uid)

            return { success: true }
        } catch (error) {
            console.error('Profile update error:', error)
            return { error }
        }
    }

    const value = {
        user,
        profile,
        loading,
        signUp,
        signIn,
        signInWithGoogle,
        signOut: signOutUser,
        resetPassword,
        updateUserProfile,
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
