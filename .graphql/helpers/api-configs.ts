import type { ApiType } from '../types';

interface ApiConfig {
  schema: string;
  schemaFile: string;
  typesFile: string;
  queryTypesFile: string;
  interfaceExtension: string;
  module: string;
  presetConfigs: {
    importTypes: {
      namespace: string;
    };
  };
}

type ApiConfigs = {
  [key in ApiType]: ApiConfig;
};

export const apiConfigs: ApiConfigs = {
  Admin: {
    schema: 'https://shopify.dev/admin-graphql-direct-proxy%%API_VERSION%%',
    schemaFile: 'admin%%API_VERSION%%.schema.json',
    typesFile: 'admin.types',
    queryTypesFile: 'admin.generated',
    interfaceExtension: `type InputMaybe<T> = AdminTypes.InputMaybe<T>;\nexport interface AdminQueries extends %%QUERY%% {}\nexport interface AdminMutations extends %%MUTATION%% {}`,
    module: '@shopify/admin-api-client',
    presetConfigs: {
      importTypes: {
        namespace: 'AdminTypes',
      },
    },
  },
  Storefront: {
    schema:
      'https://shopify.dev/storefront-graphql-direct-proxy%%API_VERSION%%',
    schemaFile: 'storefront%%API_VERSION%%.schema.json',
    typesFile: 'storefront.types',
    queryTypesFile: 'storefront.generated',
    interfaceExtension: `type InputMaybe<T> = StorefrontTypes.InputMaybe<T>;\nexport interface StorefrontQueries extends %%QUERY%% {}\nexport interface StorefrontMutations extends %%MUTATION%% {}`,
    module: '@shopify/storefront-api-client',
    presetConfigs: {
      importTypes: {
        namespace: 'StorefrontTypes',
      },
    },
  },
  Customer: {
    schema:
      'https://app.myshopify.com/services/graphql/introspection/customer?api_client_api_key=%%API_KEY%%&api_version=%%API_VERSION%%',
    schemaFile: 'customer%%API_VERSION%%.schema.json',
    typesFile: 'customer.types',
    queryTypesFile: 'customer.generated',
    interfaceExtension: `type InputMaybe<T> = CustomerTypes.InputMaybe<T>;\nexport interface CustomerQueries extends %%QUERY%% {}\nexport interface CustomerMutations extends %%MUTATION%% {}`,
    module: '@shopify/customer-api-client',
    presetConfigs: {
      importTypes: {
        namespace: 'CustomerTypes',
      },
    },
  },
};
