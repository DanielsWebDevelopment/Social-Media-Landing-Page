'use strict';

const ROLE_PERMISSIONS = Object.freeze({
    admin: ['settings:read', 'settings:write', 'reports:read'],
    viewer: ['reports:read']
});

function canAccess(user, permission) {
    const permissions = ROLE_PERMISSIONS[user && user.role] || [];
    return permissions.includes(permission);
}

module.exports = { canAccess, ROLE_PERMISSIONS };
