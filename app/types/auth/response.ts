export interface IuserResponse {
        _id: string
        userName: string
        email: string
        phone: string
        isDeleted: boolean
        isConfirmed: boolean
        enableStep_2fa: boolean
        role: string
        provider: string
        createdAt: Date
        updatedAt: Date
        profilePic: {
            secure_url: string
            public_id: string
        }
    }