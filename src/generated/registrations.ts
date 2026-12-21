/**
 * Registrations API (`/registrations/v2`).
 *
 * Generated from the Planning Center API documentation, version 2025-05-01, by
 * scripts/generate.ts. Do not edit: run `npm run spec:fetch && npm run generate`.
 *
 * @module
 */
import type { ProductGraph, ProductSchema, RootSchema } from '../core/graph.js';
import type { PcoResource } from '../core/jsonapi.js';

/** Runtime metadata for Registrations: paths and capabilities only. */
export const registrationsGraph = {
    product: 'registrations',
    slug: 'registrations',
    basePath: '/registrations/v2',
    version: '2025-05-01',
    rootVertex: 'organization',
    root: {
        attendees: { vertex: 'attendee', many: true, canCreate: false },
        campuses: { vertex: 'campus', many: true, canCreate: false },
        categories: { vertex: 'category', many: true, canCreate: false },
        people: { vertex: 'person', many: true, canCreate: false },
        registrations: { vertex: 'registration', many: true, canCreate: false },
        signups: { vertex: 'signup', many: true, canCreate: false },
    },
    vertices: {
        assignment: {
            type: 'Assignment',
            edges: {
                assignment_area: { vertex: 'assignment_area', many: true, canCreate: false },
                assignment_type: { vertex: 'assignment_type', many: true, canCreate: false },
                attendee: { vertex: 'attendee', many: true, canCreate: false },
            },
            actions: [],
            canUpdate: false,
            canDelete: false,
        },
        assignment_area: {
            type: 'AssignmentArea',
            edges: {
                assignments: { vertex: 'assignment', many: true, canCreate: false },
            },
            actions: [],
            canUpdate: false,
            canDelete: false,
        },
        assignment_type: {
            type: 'AssignmentType',
            edges: {
                assignment_areas: { vertex: 'assignment_area', many: true, canCreate: false },
            },
            actions: [],
            canUpdate: false,
            canDelete: false,
        },
        attendance_record: {
            type: 'AttendanceRecord',
            edges: {
                attendance_report: { vertex: 'attendance_report', many: true, canCreate: false },
                attendee: { vertex: 'attendee', many: true, canCreate: false },
            },
            actions: [],
            canUpdate: false,
            canDelete: false,
        },
        attendance_report: {
            type: 'AttendanceReport',
            edges: {
                attendance_records: { vertex: 'attendance_record', many: true, canCreate: false },
                signup_time: { vertex: 'signup_time', many: true, canCreate: false },
            },
            actions: [],
            canUpdate: false,
            canDelete: false,
        },
        attendee: {
            type: 'Attendee',
            edges: {
                emergency_contact: { vertex: 'emergency_contact', many: true, canCreate: false },
                person: { vertex: 'person', many: true, canCreate: false },
                registration: { vertex: 'registration', many: true, canCreate: false },
                selection_type: { vertex: 'selection_type', many: true, canCreate: false },
            },
            actions: [],
            canUpdate: false,
            canDelete: false,
            canonicalPath: '/registrations/v2/attendees',
        },
        campus: {
            type: 'Campus',
            edges: {},
            actions: [],
            canUpdate: false,
            canDelete: false,
            canonicalPath: '/registrations/v2/campuses',
        },
        category: {
            type: 'Category',
            edges: {},
            actions: [],
            canUpdate: false,
            canDelete: false,
            canonicalPath: '/registrations/v2/categories',
        },
        emergency_contact: {
            type: 'EmergencyContact',
            edges: {},
            actions: [],
            canUpdate: false,
            canDelete: false,
        },
        organization: {
            type: 'Organization',
            edges: {},
            actions: [],
            canUpdate: false,
            canDelete: false,
        },
        person: {
            type: 'Person',
            edges: {
                contributed_signups: { vertex: 'signup', many: true, canCreate: false },
            },
            actions: [],
            canUpdate: false,
            canDelete: false,
            canonicalPath: '/registrations/v2/people',
        },
        registration: {
            type: 'Registration',
            edges: {
                created_by: { vertex: 'person', many: true, canCreate: false },
                registrant_contact: { vertex: 'person', many: true, canCreate: false },
            },
            actions: [],
            canUpdate: false,
            canDelete: false,
            canonicalPath: '/registrations/v2/registrations',
        },
        selection_type: {
            type: 'SelectionType',
            edges: {},
            actions: [],
            canUpdate: false,
            canDelete: false,
        },
        signup: {
            type: 'Signup',
            edges: {
                assignment_types: { vertex: 'assignment_type', many: true, canCreate: false },
                assignments: { vertex: 'assignment', many: true, canCreate: false },
                attendance_records: { vertex: 'attendance_record', many: true, canCreate: false },
                attendance_reports: { vertex: 'attendance_report', many: true, canCreate: false },
                attendees: { vertex: 'attendee', many: true, canCreate: false },
                campuses: { vertex: 'campus', many: true, canCreate: false },
                categories: { vertex: 'category', many: true, canCreate: false },
                contributors: { vertex: 'person', many: true, canCreate: false },
                next_signup_time: { vertex: 'signup_time', many: true, canCreate: false },
                registrations: { vertex: 'registration', many: true, canCreate: false },
                selection_types: { vertex: 'selection_type', many: true, canCreate: false },
                signup_location: { vertex: 'signup_location', many: true, canCreate: false },
                signup_times: { vertex: 'signup_time', many: true, canCreate: false },
            },
            actions: [],
            canUpdate: false,
            canDelete: false,
            canonicalPath: '/registrations/v2/signups',
        },
        signup_location: {
            type: 'SignupLocation',
            edges: {},
            actions: [],
            canUpdate: false,
            canDelete: false,
        },
        signup_time: {
            type: 'SignupTime',
            edges: {},
            actions: [],
            canUpdate: false,
            canDelete: false,
        },
    },
} as const satisfies ProductGraph;

/**
 * Type-level schema of {@link Assignment}: attributes, query options, writable fields, and edges.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/assignment
 */
export interface AssignmentSchema {
    type: 'Assignment';
    attributes: {
        /** Whether the attendee was placed by auto-assign rather than by an admin. */
        automatic: boolean | null;
        created_at: string | null;
        /**
         * Query on it to sync only the assignments that changed. Assignments are never edited, so
         * moving an attendee deletes their assignment and creates a new one with a new id. Keep one
         * assignment per attendee and assignment type when syncing. Deleted assignments do not show
         * up this way, so refetch a signup's assignments in full to catch removals.
         * Page with `page[size]` and `page[after]` rather than `offset` when syncing.
         */
        updated_at: string | null;
    };
    relationships: 'assignment_area' | 'assignment_type' | 'attendee';
    includes: 'assignment_area' | 'assignment_type' | 'attendee';
    related: {
        assignment_area: 'assignment_area';
        assignment_type: 'assignment_type';
        attendee: 'attendee';
    };
    where: {
        updated_at: string | Date;
    };
    whereOps: {
        updated_at: 'gt' | 'gte' | 'lt' | 'lte';
    };
    order: 'updated_at';
    create: {};
    update: {};
    delete: false;
    actions: never;
    edges: {
        assignment_area: { vertex: 'assignment_area'; many: true; filters: never; create: false };
        assignment_type: { vertex: 'assignment_type'; many: true; filters: never; create: false };
        attendee: { vertex: 'attendee'; many: true; filters: never; create: false };
    };
}

/**
 * Type-level schema of {@link AssignmentArea}: attributes, query options, writable fields, and edges.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/assignment_area
 */
export interface AssignmentAreaSchema {
    type: 'AssignmentArea';
    attributes: {
        /**
         * Unit for `min_age` and `max_age`, `years` or `months`. `null` when the area has no age
         * restriction.
         */
        age_restriction_unit: string | null;
        /** Maximum number of attendees the area can hold. */
        capacity: number | null;
        created_at: string | null;
        /**
         * UTC time marking the start of the day attendee ages are measured on. `null` means ages
         * are measured on the day the attendee is assigned, and always `null` when the area has no
         * age restriction.
         */
        evaluate_age_at: string | null;
        /**
         * Gender the area is restricted to. `null` when the area has no gender restriction.
         */
        gender: string | null;
        /**
         * Oldest age the area accepts, in `age_restriction_unit`. `null` when there is no upper
         * restriction.
         */
        max_age: number | null;
        /**
         * Highest grade the area accepts, using the organization's grade numbers in People.
         * `null` when there is no upper restriction.
         */
        max_grade: number | null;
        /**
         * Youngest age the area accepts, in `age_restriction_unit`. `null` when there is no
         * lower restriction.
         */
        min_age: number | null;
        /**
         * Lowest grade the area accepts, using the organization's grade numbers in People
         * (0 is kindergarten in the default US grade list). `null` when there is no lower restriction.
         */
        min_grade: number | null;
        /** Name of the assignment area. */
        name: string | null;
        updated_at: string | null;
    };
    relationships: 'assignment_type';
    includes: never;
    related: {
        assignment_type: 'assignment_type';
    };
    where: {};
    whereOps: {};
    order: never;
    create: {};
    update: {};
    delete: false;
    actions: never;
    edges: {
        assignments: { vertex: 'assignment'; many: true; filters: never; create: false };
    };
}

/**
 * Type-level schema of {@link AssignmentType}: attributes, query options, writable fields, and edges.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/assignment_type
 */
export interface AssignmentTypeSchema {
    type: 'AssignmentType';
    attributes: {
        created_at: string | null;
        /** Name of the assignment type. */
        name: string | null;
        updated_at: string | null;
    };
    relationships: never;
    includes: never;
    related: {};
    where: {};
    whereOps: {};
    order: never;
    create: {};
    update: {};
    delete: false;
    actions: never;
    edges: {
        assignment_areas: { vertex: 'assignment_area'; many: true; filters: never; create: false };
    };
}

/**
 * Type-level schema of {@link AttendanceRecord}: attributes, query options, writable fields, and edges.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/attendance_record
 */
export interface AttendanceRecordSchema {
    type: 'AttendanceRecord';
    attributes: {
        /**
         * Whether the attendee was marked as attended. `false` means not attended, or not marked
         * yet while the report's `completed_at` is `null`. Records stay after an attendee
         * cancels, so check the attendee's `canceled` attribute before counting them as not
         * attended.
         */
        attended: boolean | null;
        created_at: string | null;
        /**
         * Changes when the attendee is marked as attended or not attended. Query on it to sync
         * only the records that changed. Deleted records and reports do not show up this way, so
         * refetch a report's records in full to catch removals.
         * Page with `page[size]` and `page[after]` rather than `offset` when syncing.
         */
        updated_at: string | null;
    };
    relationships: 'attendance_report' | 'attendee';
    includes: 'attendance_report' | 'attendee';
    related: {
        attendance_report: 'attendance_report';
        attendee: 'attendee';
    };
    where: {
        attended: boolean;
        updated_at: string | Date;
    };
    whereOps: {
        updated_at: 'gt' | 'gte' | 'lt' | 'lte';
    };
    order: 'updated_at';
    create: {};
    update: {};
    delete: false;
    actions: never;
    edges: {
        attendance_report: { vertex: 'attendance_report'; many: true; filters: never; create: false };
        attendee: { vertex: 'attendee'; many: true; filters: never; create: false };
    };
}

/**
 * Type-level schema of {@link AttendanceReport}: attributes, query options, writable fields, and edges.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/attendance_report
 */
export interface AttendanceReportSchema {
    type: 'AttendanceReport';
    attributes: {
        /**
         * UTC date and time the attendance is for. On signups with times, it is the start of the
         * report's signup time, and it follows that time if its start moves. Switching the report
         * to a different signup time does not change it, so prefer the signup time's `starts_at`
         * when the report has one. On signups without times, it starts at the creation time
         * rounded down to the half hour, and admins can edit it. `null` on some older reports.
         */
        attendance_taken_at: string | null;
        /**
         * UTC date and time attendance on the report was marked complete. Registrations does
         * not set this yet, so it is `null` for now. Once it is set, a record with `attended`
         * false means the attendee did not attend rather than not being marked yet.
         */
        completed_at: string | null;
        created_at: string | null;
        /** Name of the attendance report. */
        name: string | null;
        updated_at: string | null;
    };
    relationships: 'signup_time';
    includes: 'signup_time';
    related: {
        signup_time: 'signup_time';
    };
    where: {
        attendance_taken_at: string | Date;
        updated_at: string | Date;
    };
    whereOps: {
        attendance_taken_at: 'gt' | 'gte' | 'lt' | 'lte';
        updated_at: 'gt' | 'gte' | 'lt' | 'lte';
    };
    order: 'created_at' | 'updated_at';
    create: {};
    update: {};
    delete: false;
    actions: never;
    edges: {
        attendance_records: { vertex: 'attendance_record'; many: true; filters: never; create: false };
        signup_time: { vertex: 'signup_time'; many: true; filters: never; create: false };
    };
}

/**
 * Type-level schema of {@link Attendee}: attributes, query options, writable fields, and edges.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/attendee
 */
export interface AttendeeSchema {
    type: 'Attendee';
    attributes: {
        /** Whether or not the attendee is active. */
        active: boolean | null;
        /** Whether or not the attendee is canceled. */
        canceled: boolean | null;
        /**
         * Whether or not attendee has completed all necessary items (personal information, questions, forms, add ons).
         *
         *
         * Only available when requested with the `?fields` param
         */
        complete: boolean | null;
        created_at: string | null;
        /**
         * The attendee's name. Derived from the associated person record.
         *
         *
         * Only available when requested with the `?fields` param
         */
        name: string | null;
        updated_at: string | null;
        /** Whether or not the attendee is waitlisted. */
        waitlisted: boolean | null;
        /** UTC time at which the attendee was waitlisted. */
        waitlisted_at: string | null;
    };
    relationships: never;
    includes: 'emergency_contact' | 'person' | 'registration' | 'selection_type';
    related: {
        emergency_contact: 'emergency_contact';
        person: 'person';
        registration: 'registration';
        selection_type: 'selection_type';
    };
    where: {};
    whereOps: {};
    order: 'created_at';
    create: {};
    update: {};
    delete: false;
    actions: never;
    edges: {
        emergency_contact: { vertex: 'emergency_contact'; many: true; filters: never; create: false };
        person: { vertex: 'person'; many: true; filters: never; create: false };
        registration: { vertex: 'registration'; many: true; filters: never; create: false };
        selection_type: { vertex: 'selection_type'; many: true; filters: never; create: false };
    };
}

/**
 * Type-level schema of {@link Campus}: attributes, query options, writable fields, and edges.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/campus
 */
export interface CampusSchema {
    type: 'Campus';
    attributes: {
        /** City where the campus is located. */
        city: string | null;
        /** Country where the campus is located. */
        country: string | null;
        created_at: string | null;
        full_formatted_address: string | null;
        /** Name of the campus. */
        name: string | null;
        /** State or province where the campus is located. */
        state: string | null;
        /** Street address of the campus. */
        street: string | null;
        updated_at: string | null;
        /** Zip code of the campus. */
        zip: string | null;
    };
    relationships: never;
    includes: never;
    related: {};
    where: {};
    whereOps: {};
    order: never;
    create: {};
    update: {};
    delete: false;
    actions: never;
    edges: {};
}

/**
 * Type-level schema of {@link Category}: attributes, query options, writable fields, and edges.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/category
 */
export interface CategorySchema {
    type: 'Category';
    attributes: {
        created_at: string | null;
        /** Name of the category. */
        name: string | null;
        updated_at: string | null;
    };
    relationships: never;
    includes: never;
    related: {};
    where: {};
    whereOps: {};
    order: never;
    create: {};
    update: {};
    delete: false;
    actions: never;
    edges: {};
}

/**
 * Type-level schema of {@link EmergencyContact}: attributes, query options, writable fields, and edges.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/emergency_contact
 */
export interface EmergencyContactSchema {
    type: 'EmergencyContact';
    attributes: {
        name: string | null;
        /** Phone number of the emergency contact person. */
        phone_number: string | null;
    };
    relationships: never;
    includes: never;
    related: {};
    where: {};
    whereOps: {};
    order: never;
    create: {};
    update: {};
    delete: false;
    actions: never;
    edges: {};
}

/**
 * Type-level schema of {@link Organization}: attributes, query options, writable fields, and edges.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/organization
 */
export interface OrganizationSchema {
    type: 'Organization';
    attributes: {
        created_at: string | null;
        /** Name of the Organization. */
        name: string | null;
        updated_at: string | null;
    };
    relationships: never;
    includes: never;
    related: {};
    where: {};
    whereOps: {};
    order: never;
    create: {};
    update: {};
    delete: false;
    actions: never;
    edges: {};
}

/**
 * Type-level schema of {@link Person}: attributes, query options, writable fields, and edges.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/person
 */
export interface PersonSchema {
    type: 'Person';
    attributes: {
        /**
         * Whether the person is a Registrations administrator, with access to every signup.
         * Organization administrators count. Contributors are not administrators.
         */
        administrator: boolean | null;
        /**
         * Whether the person can search people in Registrations. True for administrators and for
         * contributors who can edit signups.
         */
        can_search: boolean | null;
        first_name: string | null;
        last_name: string | null;
        name: string | null;
    };
    relationships: never;
    includes: never;
    related: {};
    where: {};
    whereOps: {};
    order: never;
    create: {};
    update: {};
    delete: false;
    actions: never;
    edges: {
        contributed_signups: { vertex: 'signup'; many: true; filters: never; create: false };
    };
}

/**
 * Type-level schema of {@link Registration}: attributes, query options, writable fields, and edges.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/registration
 */
export interface RegistrationSchema {
    type: 'Registration';
    attributes: {
        created_at: string | null;
        /**
         * The registration's total cost after discounts, formatted with the signup's
         * currency symbol (for example `"$120.00"`). `null` for a free registration.
         * Accounts for discounts and every attendee on the registration.
         */
        total_cost: string | null;
        /**
         * The registration's total cost after discounts, in cents. `0` for a free
         * registration. Accounts for discounts and every attendee on the registration.
         */
        total_cost_cents: number | null;
        /**
         * The registration's outstanding balance, formatted with the signup's currency
         * symbol (for example `"$120.00"`). Accounts for discounts and every attendee
         * on the registration.
         */
        total_due: string | null;
        /**
         * The registration's outstanding balance in cents. Accounts for discounts and
         * every attendee on the registration.
         */
        total_due_cents: number | null;
        /**
         * The total amount paid toward the registration, formatted with the signup's
         * currency symbol (for example `"$120.00"`).
         */
        total_paid: string | null;
        /** The total amount paid toward the registration, in cents. */
        total_paid_cents: number | null;
        updated_at: string | null;
    };
    relationships: never;
    includes: 'created_by' | 'registrant_contact';
    related: {
        created_by: 'person';
        registrant_contact: 'person';
    };
    where: {};
    whereOps: {};
    order: 'created_at' | 'updated_at';
    create: {};
    update: {};
    delete: false;
    actions: never;
    edges: {
        created_by: { vertex: 'person'; many: true; filters: never; create: false };
        registrant_contact: { vertex: 'person'; many: true; filters: never; create: false };
    };
}

/**
 * Type-level schema of {@link SelectionType}: attributes, query options, writable fields, and edges.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/selection_type
 */
export interface SelectionTypeSchema {
    type: 'SelectionType';
    attributes: {
        /**
         * Whether the selection type has reached its maximum capacity.
         *
         *
         * Only available when requested with the `?fields` param
         */
        at_maximum_capacity: boolean | null;
        /**
         * Remaining spots for this selection type (`maximum_capacity` minus active
         * registrations). `null` when there is no capacity limit.
         *
         *
         * Only available when requested with the `?fields` param
         */
        available_capacity: number | null;
        created_at: string | null;
        /**
         * Maximum number of attendees this selection type can hold. `null` when there
         * is no capacity limit.
         */
        maximum_capacity: number | null;
        /** Name of the selection type. */
        name: string | null;
        /** Price of selection type in cents. */
        price_cents: number | null;
        /**
         * Signup currency code, example `"USD"`.
         *
         *
         * Only available when requested with the `?fields` param
         */
        price_currency: string | null;
        /**
         * Signup currency symbol, example `"$"`.
         *
         *
         * Only available when requested with the `?fields` param
         */
        price_currency_symbol: string | null;
        /**
         * Price of selection type with currency formatting (symbol not included).
         *
         *
         * Only available when requested with the `?fields` param
         */
        price_formatted: string | null;
        /**
         * Whether the selection type is available on Church Center right now. A selection
         * type scheduled to open later, or one that has closed, is `false`.
         */
        publicly_available: boolean | null;
        updated_at: string | null;
        /** Whether the selection type offers a waitlist once it is full. */
        waitlist: boolean | null;
    };
    relationships: never;
    includes: never;
    related: {};
    where: {};
    whereOps: {};
    order: never;
    create: {};
    update: {};
    delete: false;
    actions: never;
    edges: {};
}

/**
 * Type-level schema of {@link Signup}: attributes, query options, writable fields, and edges.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/signup
 */
export interface SignupSchema {
    type: 'Signup';
    attributes: {
        /** Whether the signup is archived or not. */
        archived: boolean | null;
        /**
         * Whether the signup has reached its signup-level maximum capacity.
         *
         *
         * Only available when requested with the `?fields` param
         */
        at_maximum_capacity: boolean | null;
        /** UTC time at which regsitration closes. */
        close_at: string | null;
        /**
         * Whether the signup is currently closed to new registrations. A signup is
         * closed when it is archived, has no `open_at`, has an `open_at` in the
         * future, or has a `close_at` in the past.
         */
        closed: boolean | null;
        created_at: string | null;
        /** Decription of the signup. */
        description: string | null;
        /** URL for the image used for the signup. */
        logo_url: string | null;
        /**
         * Maximum number of attendees this signup can hold across all selection types.
         * `null` when there is no signup-level capacity limit.
         */
        maximum_capacity: number | null;
        /** Name of the signup. */
        name: string | null;
        /** URL to allow people to register for signup. */
        new_registration_url: string | null;
        /**
         * Whether the signup is currently open to new registrations. Inverse of
         * `closed`.
         */
        open: boolean | null;
        /** UTC time at which regsitration opens. */
        open_at: string | null;
        updated_at: string | null;
    };
    relationships: never;
    includes:
        | 'campuses'
        | 'categories'
        | 'next_signup_time'
        | 'selection_types'
        | 'signup_location'
        | 'signup_times';
    related: {
        campuses: 'campus';
        categories: 'category';
        next_signup_time: 'signup_time';
        selection_types: 'selection_type';
        signup_location: 'signup_location';
        signup_times: 'signup_time';
    };
    where: {
        id: string;
        name: string;
    };
    whereOps: {};
    order: 'created_at' | 'updated_at';
    create: {};
    update: {};
    delete: false;
    actions: never;
    edges: {
        assignment_types: { vertex: 'assignment_type'; many: true; filters: never; create: false };
        assignments: { vertex: 'assignment'; many: true; filters: never; create: false };
        attendance_records: { vertex: 'attendance_record'; many: true; filters: never; create: false };
        attendance_reports: { vertex: 'attendance_report'; many: true; filters: never; create: false };
        attendees: { vertex: 'attendee'; many: true; filters: 'active' | 'canceled' | 'waitlist'; create: false };
        campuses: { vertex: 'campus'; many: true; filters: never; create: false };
        categories: { vertex: 'category'; many: true; filters: never; create: false };
        contributors: { vertex: 'person'; many: true; filters: never; create: false };
        next_signup_time: { vertex: 'signup_time'; many: true; filters: never; create: false };
        registrations: { vertex: 'registration'; many: true; filters: never; create: false };
        selection_types: { vertex: 'selection_type'; many: true; filters: 'publicly_available'; create: false };
        signup_location: { vertex: 'signup_location'; many: true; filters: never; create: false };
        signup_times: { vertex: 'signup_time'; many: true; filters: 'future' | 'past'; create: false };
    };
}

/**
 * Type-level schema of {@link SignupLocation}: attributes, query options, writable fields, and edges.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/signup_location
 */
export interface SignupLocationSchema {
    type: 'SignupLocation';
    attributes: {
        /**
         * The address data of the signup location, which includes details like street, city, state, and postal code.
         *
         *
         * Only available when requested with the `?fields` param
         */
        address_data: Record<string, unknown> | null;
        created_at: string | null;
        /**
         * The formatted address of the signup location, which may not include subpremise details.
         */
        formatted_address: string | null;
        /**
         * The fully formatted address of the signup location, including subpremise details.
         */
        full_formatted_address: string | null;
        /** The latitude of the signup location. */
        latitude: string | null;
        /** The type of location, such as `address`, `coords`, or `online`. */
        location_type: string | null;
        /** The longitude of the signup location. */
        longitude: string | null;
        /** The name of the signup location. */
        name: string | null;
        /** The subpremise of the signup location, such as an building or room number. */
        subpremise: string | null;
        updated_at: string | null;
        /** The URL for the signup location, if applicable (e.g., for online events). */
        url: string | null;
    };
    relationships: never;
    includes: never;
    related: {};
    where: {};
    whereOps: {};
    order: never;
    create: {};
    update: {};
    delete: false;
    actions: never;
    edges: {};
}

/**
 * Type-level schema of {@link SignupTime}: attributes, query options, writable fields, and edges.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/signup_time
 */
export interface SignupTimeSchema {
    type: 'SignupTime';
    attributes: {
        /** Whether or not the signup time is all day. */
        all_day: boolean | null;
        created_at: string | null;
        /** End date and time of signup time. */
        ends_at: string | null;
        /** Start date and time of signup time. */
        starts_at: string | null;
        updated_at: string | null;
    };
    relationships: never;
    includes: never;
    related: {};
    where: {};
    whereOps: {};
    order: never;
    create: {};
    update: {};
    delete: false;
    actions: never;
    edges: {};
}

/** Type-level schema of every Registrations resource, keyed by vertex id. */
export type RegistrationsSchema = {
    assignment: AssignmentSchema;
    assignment_area: AssignmentAreaSchema;
    assignment_type: AssignmentTypeSchema;
    attendance_record: AttendanceRecordSchema;
    attendance_report: AttendanceReportSchema;
    attendee: AttendeeSchema;
    campus: CampusSchema;
    category: CategorySchema;
    emergency_contact: EmergencyContactSchema;
    organization: OrganizationSchema;
    person: PersonSchema;
    registration: RegistrationSchema;
    selection_type: SelectionTypeSchema;
    signup: SignupSchema;
    signup_location: SignupLocationSchema;
    signup_time: SignupTimeSchema;
};

/** Edges available from the product root (`/registrations/v2`). */
export type RegistrationsRoot = {
    attendees: { vertex: 'attendee'; many: true; filters: never; create: false };
    campuses: { vertex: 'campus'; many: true; filters: never; create: false };
    categories: { vertex: 'category'; many: true; filters: never; create: false };
    people: { vertex: 'person'; many: true; filters: 'administrators' | 'contributors'; create: false };
    registrations: { vertex: 'registration'; many: true; filters: never; create: false };
    signups: { vertex: 'signup'; many: true; filters: 'archived' | 'unarchived'; create: false };
};

type AssertSchema<T extends ProductSchema> = T;
type AssertRoot<T extends RootSchema> = T;
type SchemaCheck = [AssertSchema<RegistrationsSchema>, AssertRoot<RegistrationsRoot>];

/**
 * An `Assignment` places one attendee in one assignment area. Registrations gives each
 * attendee at most one assignment per assignment type.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/assignment
 */
export type Assignment = PcoResource<AssignmentSchema>;
/**
 * Attributes of {@link Assignment}.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/assignment
 */
export type AssignmentAttributes = AssignmentSchema['attributes'];

/**
 * An `Assignment_area` is one place attendees can be assigned within an assignment type,
 * for example "Cabin A". An area can be restricted by gender, and by either grade or age.
 * Auto-assign only places attendees who meet the restrictions, but admins can place anyone
 * by hand. Selection type restrictions are not included yet.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/assignment_area
 */
export type AssignmentArea = PcoResource<AssignmentAreaSchema>;
/**
 * Attributes of {@link AssignmentArea}.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/assignment_area
 */
export type AssignmentAreaAttributes = AssignmentAreaSchema['attributes'];

/**
 * An `Assignment_type` groups a signup's assignment areas, for example "Cabin" or "Bus".
 * Registrations places each attendee in at most one area per assignment type.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/assignment_type
 */
export type AssignmentType = PcoResource<AssignmentTypeSchema>;
/**
 * Attributes of {@link AssignmentType}.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/assignment_type
 */
export type AssignmentTypeAttributes = AssignmentTypeSchema['attributes'];

/**
 * An `Attendance_record` is one attendee's entry on an `Attendance_report` roster.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/attendance_record
 */
export type AttendanceRecord = PcoResource<AttendanceRecordSchema>;
/**
 * Attributes of {@link AttendanceRecord}.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/attendance_record
 */
export type AttendanceRecordAttributes = AttendanceRecordSchema['attributes'];

/**
 * An `Attendance_report` is one instance of taking attendance for a signup. It has an
 * `Attendance_record` for each attendee on its roster, whether or not they attended.
 * Attendees without a record were not on the roster, so do not count them as not attended.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/attendance_report
 */
export type AttendanceReport = PcoResource<AttendanceReportSchema>;
/**
 * Attributes of {@link AttendanceReport}.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/attendance_report
 */
export type AttendanceReportAttributes = AttendanceReportSchema['attributes'];

/**
 * An `Attendee` is a person registered for a signup.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/attendee
 */
export type Attendee = PcoResource<AttendeeSchema>;
/**
 * Attributes of {@link Attendee}.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/attendee
 */
export type AttendeeAttributes = AttendeeSchema['attributes'];

/**
 * A `Campus` is a location belonging to an Organization.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/campus
 */
export type Campus = PcoResource<CampusSchema>;
/**
 * Attributes of {@link Campus}.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/campus
 */
export type CampusAttributes = CampusSchema['attributes'];

/**
 * A `Category` is a label used to group together and find signups more easily.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/category
 */
export type Category = PcoResource<CategorySchema>;
/**
 * Attributes of {@link Category}.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/category
 */
export type CategoryAttributes = CategorySchema['attributes'];

/**
 * `Emergency_Contact` is the person assigned as the emergency contact for an attendee.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/emergency_contact
 */
export type EmergencyContact = PcoResource<EmergencyContactSchema>;
/**
 * Attributes of {@link EmergencyContact}.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/emergency_contact
 */
export type EmergencyContactAttributes = EmergencyContactSchema['attributes'];

/**
 * The root level `Organization` record which serves as a link to `Signup`s.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/organization
 */
export type Organization = PcoResource<OrganizationSchema>;
/**
 * Attributes of {@link Organization}.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/organization
 */
export type OrganizationAttributes = OrganizationSchema['attributes'];

/**
 * A Person resource.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/person
 */
export type Person = PcoResource<PersonSchema>;
/**
 * Attributes of {@link Person}.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/person
 */
export type PersonAttributes = PersonSchema['attributes'];

/**
 * A Registration resource.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/registration
 */
export type Registration = PcoResource<RegistrationSchema>;
/**
 * Attributes of {@link Registration}.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/registration
 */
export type RegistrationAttributes = RegistrationSchema['attributes'];

/**
 * `Selection_Types` are used to present the options people register for in a signup.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/selection_type
 */
export type SelectionType = PcoResource<SelectionTypeSchema>;
/**
 * Attributes of {@link SelectionType}.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/selection_type
 */
export type SelectionTypeAttributes = SelectionTypeSchema['attributes'];

/**
 * A `Signup` is an organization signup that people can register for.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/signup
 */
export type Signup = PcoResource<SignupSchema>;
/**
 * Attributes of {@link Signup}.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/signup
 */
export type SignupAttributes = SignupSchema['attributes'];

/**
 * `Signup_location` is the location of a signup.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/signup_location
 */
export type SignupLocation = PcoResource<SignupLocationSchema>;
/**
 * Attributes of {@link SignupLocation}.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/signup_location
 */
export type SignupLocationAttributes = SignupLocationSchema['attributes'];

/**
 * `Signup_time`s are associated with a signup, which can have multiple signup times.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/signup_time
 */
export type SignupTime = PcoResource<SignupTimeSchema>;
/**
 * Attributes of {@link SignupTime}.
 *
 * @see https://api.planningcenteronline.com/docs/apps/registrations/versions/2025-05-01/vertices/signup_time
 */
export type SignupTimeAttributes = SignupTimeSchema['attributes'];
