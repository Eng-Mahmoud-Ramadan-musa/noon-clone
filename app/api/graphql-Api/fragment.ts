export const USER_FRAGMENT = `
    fragment UserFragment on IUserDto {
        _id
        userName
        email
        phone
        isDeleted
        isConfirmed
        enableStep_2fa
        role
        provider
        createdAt
        updatedAt
        profilePic {
            secure_url
            public_id
        }
    }
`;

export const PRODUCT_FRAGMENT = `
    fragment ProductFragment on Product {
        _id
        title
        slug
        description
        price
        discount
        discountType
        finalPrice
        stock
        folderId
        createdAt
        updatedAt
    }
`;

export const CATEGORY_FRAGMENT = `
    fragment CategoryFragment on Category {
        _id
        name
        slug
        createdAt
        updatedAt
    }
`;

export const ORDER_FRAGMENT = `
    fragment OrderFragment on Order {
        _id
        title
        address
        paymentMethod
        orderStatus
        createdAt
        updatedAt
        createdBy {
            _id
            userName
            email
            profilePic {
                secure_url
                public_id
            }
        }
        productItems {
            _id
            title
            slug
            description
            price
            discount
            discountType
            finalPrice
            stock
            folderId
            createdAt
            updatedAt
            createdBy {
                _id
                userName
                email
                profilePic {
                    secure_url
                    public_id
                }
            }
            updatedBy {
                _id
                userName
                email
                profilePic {
                    secure_url
                    public_id
                }
            }
            images {
                secure_url
                public_id
            }
        }
    }
`;
