/* eslint-disable eslint-comments/disable-enable-pair */
/* eslint-disable eslint-comments/no-unlimited-disable */
/* eslint-disable */
import * as AdminTypes from './admin.types';

export type ShopQueryQueryVariables = AdminTypes.Exact<{ [key: string]: never; }>;


export type ShopQueryQuery = { app?: AdminTypes.Maybe<Pick<AdminTypes.App, 'id'>>, shop: (
    Pick<AdminTypes.Shop, 'currencyCode' | 'id' | 'ianaTimezone' | 'timezoneAbbreviation' | 'myshopifyDomain' | 'name'>
    & { currencySettings: { nodes: Array<Pick<AdminTypes.CurrencySetting, 'currencyCode' | 'currencyName' | 'enabled'>> }, primaryDomain: Pick<AdminTypes.Domain, 'url'> }
  ), shopLocales: Array<Pick<AdminTypes.ShopLocale, 'name' | 'locale' | 'primary' | 'published'>> };

export type CreateStoreMetaobjectMutationVariables = AdminTypes.Exact<{
  fields: Array<AdminTypes.MetaobjectFieldInput> | AdminTypes.MetaobjectFieldInput;
}>;


export type CreateStoreMetaobjectMutation = { metaobjectCreate?: AdminTypes.Maybe<{ metaobject?: AdminTypes.Maybe<(
      Pick<AdminTypes.Metaobject, 'id' | 'type'>
      & { title?: AdminTypes.Maybe<Pick<AdminTypes.MetaobjectField, 'value'>>, address1?: AdminTypes.Maybe<Pick<AdminTypes.MetaobjectField, 'value'>>, address2?: AdminTypes.Maybe<Pick<AdminTypes.MetaobjectField, 'value'>>, city?: AdminTypes.Maybe<Pick<AdminTypes.MetaobjectField, 'value'>>, postcode?: AdminTypes.Maybe<Pick<AdminTypes.MetaobjectField, 'value'>> }
    )> }> };

export type UpdateCheckoutBrandingMutationVariables = AdminTypes.Exact<{
  checkoutProfileId: AdminTypes.Scalars['ID']['input'];
  input: AdminTypes.CheckoutBrandingInput;
}>;


export type UpdateCheckoutBrandingMutation = { checkoutBrandingUpsert?: AdminTypes.Maybe<{ checkoutBranding?: AdminTypes.Maybe<{ customizations?: AdminTypes.Maybe<{ headingLevel1?: AdminTypes.Maybe<{ typography?: AdminTypes.Maybe<Pick<AdminTypes.CheckoutBrandingTypographyStyle, 'font' | 'kerning' | 'letterCase' | 'size' | 'weight'>> }>, headingLevel2?: AdminTypes.Maybe<{ typography?: AdminTypes.Maybe<Pick<AdminTypes.CheckoutBrandingTypographyStyle, 'font' | 'kerning' | 'letterCase' | 'size' | 'weight'>> }>, headingLevel3?: AdminTypes.Maybe<{ typography?: AdminTypes.Maybe<Pick<AdminTypes.CheckoutBrandingTypographyStyle, 'font' | 'kerning' | 'letterCase' | 'size' | 'weight'>> }> }> }>, userErrors: Array<Pick<AdminTypes.CheckoutBrandingUpsertUserError, 'field' | 'message'>> }> };

export type CheckoutProfilesQueryVariables = AdminTypes.Exact<{ [key: string]: never; }>;


export type CheckoutProfilesQuery = { checkoutProfiles: { nodes: Array<Pick<AdminTypes.CheckoutProfile, 'id' | 'isPublished' | 'name' | 'updatedAt'>> } };

export type CheckoutBrandingQueryVariables = AdminTypes.Exact<{
  checkoutProfileId: AdminTypes.Scalars['ID']['input'];
}>;


export type CheckoutBrandingQuery = { checkoutBranding?: AdminTypes.Maybe<{ customizations?: AdminTypes.Maybe<{ headingLevel1?: AdminTypes.Maybe<{ typography?: AdminTypes.Maybe<Pick<AdminTypes.CheckoutBrandingTypographyStyle, 'font' | 'kerning' | 'letterCase' | 'size' | 'weight'>> }>, headingLevel2?: AdminTypes.Maybe<{ typography?: AdminTypes.Maybe<Pick<AdminTypes.CheckoutBrandingTypographyStyle, 'font' | 'kerning' | 'letterCase' | 'size' | 'weight'>> }>, headingLevel3?: AdminTypes.Maybe<{ typography?: AdminTypes.Maybe<Pick<AdminTypes.CheckoutBrandingTypographyStyle, 'font' | 'kerning' | 'letterCase' | 'size' | 'weight'>> }>, primaryButton?: AdminTypes.Maybe<(
        Pick<AdminTypes.CheckoutBrandingButton, 'background' | 'blockPadding' | 'border' | 'cornerRadius' | 'inlinePadding'>
        & { typography?: AdminTypes.Maybe<Pick<AdminTypes.CheckoutBrandingTypographyStyle, 'font' | 'kerning' | 'letterCase' | 'size' | 'weight'>> }
      )>, secondaryButton?: AdminTypes.Maybe<(
        Pick<AdminTypes.CheckoutBrandingButton, 'background' | 'blockPadding' | 'border' | 'cornerRadius' | 'inlinePadding'>
        & { typography?: AdminTypes.Maybe<Pick<AdminTypes.CheckoutBrandingTypographyStyle, 'font' | 'kerning' | 'letterCase' | 'size' | 'weight'>> }
      )> }> }> };

export type StoresQueryVariables = AdminTypes.Exact<{
  first: AdminTypes.Scalars['Int']['input'];
  after?: AdminTypes.InputMaybe<AdminTypes.Scalars['String']['input']>;
}>;


export type StoresQuery = { metaobjects: { nodes: Array<(
      Pick<AdminTypes.Metaobject, 'id' | 'type'>
      & { title?: AdminTypes.Maybe<Pick<AdminTypes.MetaobjectField, 'value'>>, address1?: AdminTypes.Maybe<Pick<AdminTypes.MetaobjectField, 'value'>>, address2?: AdminTypes.Maybe<Pick<AdminTypes.MetaobjectField, 'value'>>, city?: AdminTypes.Maybe<Pick<AdminTypes.MetaobjectField, 'value'>>, postcode?: AdminTypes.Maybe<Pick<AdminTypes.MetaobjectField, 'value'>> }
    )>, pageInfo: Pick<AdminTypes.PageInfo, 'hasNextPage' | 'endCursor'> } };

interface GeneratedQueryTypes {
  "#graphql\n      query ShopQuery {\n        app {\n          id\n        }\n        shop {\n          currencyCode\n          currencySettings (first: 1) {\n            nodes {\n              currencyCode\n              currencyName\n              enabled\n            }\n          }\n          id\n          ianaTimezone\n          timezoneAbbreviation\n          myshopifyDomain\n          name\n          primaryDomain {\n            url\n          }\n        }\n        shopLocales {\n          name\n          locale\n          primary\n          published\n        }\n      }": {return: ShopQueryQuery, variables: ShopQueryQueryVariables},
  "#graphql\n      query CheckoutProfiles {\n        checkoutProfiles (first: 100, sortKey: UPDATED_AT, reverse: true) {\n          nodes {\n            id\n            isPublished\n            name\n            updatedAt\n          }\n        }\n      }\n    ": {return: CheckoutProfilesQuery, variables: CheckoutProfilesQueryVariables},
  "#graphql\n      query CheckoutBranding ($checkoutProfileId: ID!) {\n        checkoutBranding(checkoutProfileId: $checkoutProfileId) {\n          customizations {\n            headingLevel1 {\n              typography {\n                font\n                kerning\n                letterCase\n                size\n                weight\n              }\n            }\n            headingLevel2 {\n              typography {\n                font\n                kerning\n                letterCase\n                size\n                weight\n              }\n            }\n            headingLevel3 {\n              typography {\n                font\n                kerning\n                letterCase\n                size\n                weight\n              }\n            }\n            primaryButton {\n            \tbackground\n             \tblockPadding\n              border\n              cornerRadius\n              inlinePadding\n              typography {\n\t              font\n\t              kerning\n\t              letterCase\n\t              size\n\t              weight\n              }\n            }\n            secondaryButton {\n            \tbackground\n             \tblockPadding\n              border\n              cornerRadius\n              inlinePadding\n              typography {\n\t              font\n\t              kerning\n\t              letterCase\n\t              size\n\t              weight\n              }\n            }\n          }\n        }\n      }\n    ": {return: CheckoutBrandingQuery, variables: CheckoutBrandingQueryVariables},
  "#graphql\n    query Stores ($first: Int!, $after: String) {\n      metaobjects (type: \"$app:store\", first: $first, after: $after) {\n        nodes {\n          id\n          type\n          title: field(key: \"title\") { value }\n          address1: field(key: \"address_1\") { value },\n          address2: field(key: \"address_2\") { value },\n          city: field(key: \"city\") { value },\n          postcode: field(key: \"postcode\") { value },\n        }\n        pageInfo {\n          hasNextPage\n          endCursor\n        }\n      }\n    }\n    ": {return: StoresQuery, variables: StoresQueryVariables},
  "#graphql\n        query Stores ($first: Int!, $after: String) {\n          metaobjects (type: \"$app:store\", first: $first, after: $after) {\n            nodes {\n              id\n              type\n              title: field(key: \"title\") { value }\n              address1: field(key: \"address_1\") { value },\n              address2: field(key: \"address_2\") { value },\n              city: field(key: \"city\") { value },\n              postcode: field(key: \"postcode\") { value },\n            }\n            pageInfo {\n              hasNextPage\n              endCursor\n            }\n          }\n        }\n        ": {return: StoresQuery, variables: StoresQueryVariables},
}

interface GeneratedMutationTypes {
  "#graphql\n    mutation CreateStoreMetaobject ($fields: [MetaobjectFieldInput!]!) {\n      metaobjectCreate(metaobject: {\n        type: \"$app:store\",\n        fields: $fields\n      }) {\n        metaobject {\n          id\n          type\n          title: field(key: \"title\") { value }\n          address1: field(key: \"address_1\") { value },\n          address2: field(key: \"address_2\") { value },\n          city: field(key: \"city\") { value },\n          postcode: field(key: \"postcode\") { value },\n        }\n      }\n    }\n    ": {return: CreateStoreMetaobjectMutation, variables: CreateStoreMetaobjectMutationVariables},
  "#graphql\n      mutation UpdateCheckoutBranding($checkoutProfileId: ID!, $input: CheckoutBrandingInput!) {\n        checkoutBrandingUpsert(checkoutProfileId: $checkoutProfileId, checkoutBrandingInput: $input) {\n          checkoutBranding {\n            customizations {\n              headingLevel1 {\n                typography {\n                  font\n                  kerning\n                  letterCase\n                  size\n                  weight\n                }\n              }\n              headingLevel2 {\n                typography {\n                  font\n                  kerning\n                  letterCase\n                  size\n                  weight\n                }\n              }\n              headingLevel3 {\n                typography {\n                  font\n                  kerning\n                  letterCase\n                  size\n                  weight\n                }\n              }\n            }\n          }\n          userErrors {\n            field\n            message\n          }\n        }\n      }\n    ": {return: UpdateCheckoutBrandingMutation, variables: UpdateCheckoutBrandingMutationVariables},
  "#graphql\n    mutation UpdateCheckoutBranding($checkoutProfileId: ID!, $input: CheckoutBrandingInput!) {\n      checkoutBrandingUpsert(checkoutProfileId: $checkoutProfileId, checkoutBrandingInput: $input) {\n        checkoutBranding {\n          customizations {\n            headingLevel1 {\n              typography {\n                font\n                kerning\n                letterCase\n                size\n                weight\n              }\n            }\n            headingLevel2 {\n              typography {\n                font\n                kerning\n                letterCase\n                size\n                weight\n              }\n            }\n            headingLevel3 {\n              typography {\n                font\n                kerning\n                letterCase\n                size\n                weight\n              }\n            }\n          }\n        }\n        userErrors {\n          field\n          message\n        }\n      }\n    }\n    ": {return: UpdateCheckoutBrandingMutation, variables: UpdateCheckoutBrandingMutationVariables},
}
type InputMaybe<T> = AdminTypes.InputMaybe<T>;
export interface AdminQueries extends GeneratedQueryTypes {}
export interface AdminMutations extends GeneratedMutationTypes {}
