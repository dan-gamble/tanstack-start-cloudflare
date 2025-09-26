import { pluckConfig } from "@shopify/graphql-codegen";
import type { IGraphQLProject, IGraphQLProjects, SchemaPointer } from "graphql-config";
import fs from "node:fs";
import { SHOPIFY_API_VERSION } from "./src/integrations/shopify/constants";
import { getOutputFiles } from "./.graphql/helpers/get-output-files";
import { getSchemaData } from "./.graphql/helpers/get-schema-data";
import { preset } from "./.graphql/preset";
import { ApiType } from "./.graphql/types";

type Config = IGraphQLProject & IGraphQLProjects;

function getConfig() {
  const outputDir = "./src/integrations/shopify/types";

  const { schema, schemaFile } = getSchemaData(outputDir, ApiType.Admin, {
    apiVersion: SHOPIFY_API_VERSION,
  });
  const schemaFileExists = fs.existsSync(`${schemaFile}`);

  const { typesFile, queryTypesFile } = getOutputFiles(ApiType.Admin, false);

  const documents = ["./src/**/*.{ts,tsx}"]

  const config: Config = {
    projects: {
      default: {
        schema: schemaFileExists ? schemaFile : (schema as SchemaPointer),
        documents,
        extensions: {
          codegen: {
            pluckConfig,
            generates: {
              ...(
                schemaFileExists
                  ? {}
                  : {
                    [schemaFile]: {
                      schema,
                      plugins: ['introspection'],
                      config: {
                        minify: true,
                      }
                    }
                  }
              ),
              [`${outputDir}/${typesFile}`]: {
                schema: schemaFileExists ? schemaFile : schema,
                plugins: ['typescript']
              },
              [`${outputDir}/${queryTypesFile}`]: {
                schema: schemaFileExists ? schemaFile : schema,
                documents,
                preset,
                presetConfig: {
                  apiType: ApiType.Admin,
                }
              }
            }
          }
        }
      },
    },
    schema: `https://shopify.dev/admin-graphql-direct-proxy/${SHOPIFY_API_VERSION}`,
  };

  let extensions: string[] = [];
  try {
    extensions = fs.readdirSync("./extensions");
  } catch {
    // ignore if no extensions
  }

  for (const entry of extensions) {
    const extensionPath = `./extensions/${entry}`;
    const schema = `${extensionPath}/schema.graphql`;
    if (!fs.existsSync(schema)) {
      continue;
    }
    config.projects[entry] = {
      schema,
      documents: [`${extensionPath}/**/*.graphql`],
    };
  }

  return config;
}

export default getConfig();
