import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
/**
 * Helper for filtering JSON entries that have `null` on the database (empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const DbNull: import("@prisma/client-runtime-utils").DbNullClass;
/**
 * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
/**
 * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
export declare const ModelName: {
    readonly users: "users";
    readonly contests: "contests";
    readonly mcq_questions: "mcq_questions";
    readonly dsa_problems: "dsa_problems";
    readonly test_cases: "test_cases";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const UsersScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly email: "email";
    readonly password: "password";
    readonly role: "role";
    readonly created_at: "created_at";
};
export type UsersScalarFieldEnum = (typeof UsersScalarFieldEnum)[keyof typeof UsersScalarFieldEnum];
export declare const ContestsScalarFieldEnum: {
    readonly id: "id";
    readonly title: "title";
    readonly description: "description";
    readonly creator_id: "creator_id";
    readonly start_time: "start_time";
    readonly end_time: "end_time";
    readonly created_at: "created_at";
};
export type ContestsScalarFieldEnum = (typeof ContestsScalarFieldEnum)[keyof typeof ContestsScalarFieldEnum];
export declare const Mcq_questionsScalarFieldEnum: {
    readonly id: "id";
    readonly contest_id: "contest_id";
    readonly question_text: "question_text";
    readonly options: "options";
    readonly points: "points";
    readonly created_at: "created_at";
};
export type Mcq_questionsScalarFieldEnum = (typeof Mcq_questionsScalarFieldEnum)[keyof typeof Mcq_questionsScalarFieldEnum];
export declare const Dsa_problemsScalarFieldEnum: {
    readonly id: "id";
    readonly contest_id: "contest_id";
    readonly title: "title";
    readonly description: "description";
    readonly tags: "tags";
    readonly points: "points";
    readonly time_limit: "time_limit";
    readonly memory_limit: "memory_limit";
    readonly created_at: "created_at";
};
export type Dsa_problemsScalarFieldEnum = (typeof Dsa_problemsScalarFieldEnum)[keyof typeof Dsa_problemsScalarFieldEnum];
export declare const Test_casesScalarFieldEnum: {
    readonly id: "id";
    readonly problem_id: "problem_id";
    readonly input: "input";
    readonly expected_output: "expected_output";
    readonly is_hidden: "is_hidden";
    readonly created_at: "created_at";
};
export type Test_casesScalarFieldEnum = (typeof Test_casesScalarFieldEnum)[keyof typeof Test_casesScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const JsonNullValueInput: {
    readonly JsonNull: "JsonNull";
};
export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const JsonNullValueFilter: {
    readonly DbNull: "DbNull";
    readonly JsonNull: "JsonNull";
    readonly AnyNull: "AnyNull";
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
//# sourceMappingURL=prismaNamespaceBrowser.d.ts.map