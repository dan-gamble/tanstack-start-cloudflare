/* eslint-disable eslint-comments/disable-enable-pair */
/* eslint-disable eslint-comments/no-unlimited-disable */
/* eslint-disable */
import * as AdminTypes from './admin.types';

export type AppIdQueryVariables = AdminTypes.Exact<{ [key: string]: never; }>;


export type AppIdQuery = { shop: Pick<AdminTypes.Shop, 'id'>, app?: AdminTypes.Maybe<Pick<AdminTypes.App, 'id'>> };

interface GeneratedQueryTypes {
  "#graphql\n\t  query appId {\n\t    shop {\n\t      id\n\t    }\n\t    app {\n\t      id\n\t    }\n\t  }\n\t": {return: AppIdQuery, variables: AppIdQueryVariables},
}

interface GeneratedMutationTypes {
}
type InputMaybe<T> = AdminTypes.InputMaybe<T>;
export interface AdminQueries extends GeneratedQueryTypes {}
export interface AdminMutations extends GeneratedMutationTypes {}
