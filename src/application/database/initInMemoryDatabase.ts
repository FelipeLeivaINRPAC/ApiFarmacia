import type { Service } from "../../domain/entities/service.js";
import { Permission } from "../../domain/entities/permission.js";
import { Role } from "../../domain/entities/role.js";
import type { User } from "../../domain/entities/user.js";
import type { Account } from "../../domain/entities/account.js";
import { AccountType } from "../../domain/entities/accountType.js";

interface RolePermission {
    role_id: number;
    permission_id: number;
}

export interface InMemoryDatabase {
    users: User[];
    roles: Role[];
    permissions: Permission[];
    roles_permissions: RolePermission[];
    services: Service[];
    accounts: Account[];
    accountTypes: AccountType[];
}

export async function initInMemoryDatabase(): Promise<InMemoryDatabase> {

    const accountTypes: AccountType[] = [
        new AccountType({
            id: 1, code: 'user'
        }),
        new AccountType({
            id: 2, code: 'service'
        })
    ];

    // ===============================
    // PERMISSIONS
    // ===============================
    const listPermissions = [
        {service: 'Authentication', code: 'users.read'},
        {service: 'Authentication', code: 'users.create'},
        {service: 'Authentication', code: 'users.update'},
        {service: 'Authentication', code: 'permissions.read'},
        {service: 'Authentication', code: 'permissions.create'},
        {service: 'Authentication', code: 'permissions.update'},
        {service: 'Authentication', code: 'permissions.delete'},
        {service: 'Authentication', code: 'roles.read'},
        {service: 'Authentication', code: 'roles.create'},
        {service: 'Authentication', code: 'roles.update'},
        {service: 'Authentication', code: 'roles.delete'},
        {service: 'Authentication', code: 'services.read'},
        {service: 'Authentication', code: 'services.create'},
        {service: 'Authentication', code: 'services.update'},
        {service: 'Authentication', code: 'services.delete'},
        {service: 'Authentication', code: 'accounts.read'},
        {service: 'Authentication', code: 'accounts.update'},
        {service: 'Authentication', code: 'accounts.delete'},
    ];

    let permissionId = 1;
    const permissions: Permission[] = [];

    for (const permission of listPermissions) {
        permissions.push(new Permission({
            id: permissionId++,
            code: permission.code,
            description: `This permission was generate to testing`,
            service: permission.service
        }));
    }

    // ===============================
    // ROLES
    // ===============================
    const roles: Role[] = [
        new Role({
            id: 1,
            name: 'SUPER_ADMIN',
            description: 'This role was generate to testing',
            permissions: []
        }),
        new Role({
            id: 2,
            name: 'ADMIN',
            description: 'This role was generate to testing',
            permissions: []
        }),
        new Role({
            id: 3,
            name: 'USER',
            description: 'This role was generate to testing',
            permissions: []
        })
    ];

    // ===============================
    // ROLE ↔ PERMISSIONS
    // ===============================

    const roles_permissions: RolePermission[] = [];

    const findPermissionId = (code: string): number | undefined =>
        permissions.find(p => p.code === code)?.id;

    // SUPER_ADMIN → all permissions
    for (const perm of permissions) {
        roles_permissions.push({
            role_id: 1,
            permission_id: perm.id
        });
    }

    // ADMIN permissions
    const adminPermissions = [
        {service: 'Authentication', code: 'users.read'},
        {service: 'Authentication', code: 'users.create'},
        {service: 'Authentication', code: 'users.update'},
        {service: 'Authentication', code: 'permissions.read'},
        {service: 'Authentication', code: 'permissions.create'},
        {service: 'Authentication', code: 'permissions.update'},
        {service: 'Authentication', code: 'roles.read'},
        {service: 'Authentication', code: 'roles.create'},
        {service: 'Authentication', code: 'roles.update'},
        {service: 'Authentication', code: 'services.read'},
        {service: 'Authentication', code: 'services.create'},
        {service: 'Authentication', code: 'services.update'},
    ];

    for (const p of adminPermissions) {
        const permId = findPermissionId(p.code);
        if (permId) {
            roles_permissions.push({
                role_id: 2,
                permission_id: permId
            });
        }
    }

    // USER permissions
    const userPermissions = [
        {service: 'Authentication', code: 'users.read'},
        {service: 'Authentication', code: 'users.update'},
        {service: 'Authentication', code: 'permissions.read'},
        {service: 'Authentication', code: 'roles.read'},
        {service: 'Authentication', code: 'services.read'},
        {service: 'Authentication', code: 'services.update'},
    ];

    for (const p of userPermissions) {
        const permId = findPermissionId(p.code);
        if (permId) {
            roles_permissions.push({
                role_id: 3,
                permission_id: permId
            });
        }
    }


    // ===============================
    // HYDRATE ROLE → PERMISSIONS
    // ===============================

    for (const role of roles) {
        const permissionIds = roles_permissions
            .filter(rp => rp.role_id === role.id)
            .map(rp => rp.permission_id);

        role.permissions = permissions.filter(p =>
            permissionIds.includes(p.id)
        );
    }

    // ===============================
    // DEFAULT ADMIN USER (optional)
    // ===============================

    const users: User[] = [
        {
            id: 1,
            rut: 1,
            dv: '0',
            name: "Super",
            firstLastname: "Admin",
            secondLastname: "Admin",
            email: "superadmin@inrpac.cl",
            password: "$2a$10$AaAGAtOFIhv5Xx42sRnmUu8qUXC8yyMnmPeuvAV9alxlwsGly4sCG",
            accountId: 1,
        } as User,
        {
            id: 2,
            rut: 2,
            dv: '0',
            name: "Admin",
            firstLastname: "Admin",
            secondLastname: "Admin",
            email: "admin@inrpac.cl",
            password: "$2a$10$AaAGAtOFIhv5Xx42sRnmUu8qUXC8yyMnmPeuvAV9alxlwsGly4sCG",
            accountId: 2,
        } as User,
        {
            id: 3,
            rut: 3,
            dv: '3',
            name: "User",
            firstLastname: "User",
            secondLastname: "User",
            email: "user@inrpac.cl",
            password: "$2a$10$AaAGAtOFIhv5Xx42sRnmUu8qUXC8yyMnmPeuvAV9alxlwsGly4sCG",
            accountId: 3,
        } as User,
    ];

    const accounts: Account[] = [
        {
            id: 1,
            accountTypeId: 1,
            code: accountTypes[0].code,
            type: users[0],
            role: roles[0],
            isActive: true,
            isDeleted: false,
            createdAt: new Date(),
            updatedAt: null,
            deletedAt: null
        } as Account,
        {
            id: 2,
            accountTypeId: 1,
            code: accountTypes[0].code,
            type: users[1],
            role: roles[1],
            permissions: adminPermissions,
            isActive: true,
            isDeleted: false,
            createdAt: new Date(),
            updatedAt: null,
            deletedAt: null
        } as Account,
        {
            id: 3,
            accountTypeId: 1,
            code: accountTypes[0].code,
            type: users[2],
            role: roles[2],
            permissions: userPermissions,
            isActive: true,
            isDeleted: false,
            createdAt: new Date(),
            updatedAt: null,
            deletedAt: null
        } as Account,
    ]

    

    // ===============================
    // RETURN SHARED DB
    // ===============================

    return {
        users,
        roles,
        permissions,
        roles_permissions,
        services: [],
        accounts,
        accountTypes
    };
}