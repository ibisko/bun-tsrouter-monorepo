import { ReplaceSpecificLeaf } from "@packages/tsrouter/server";
declare const mainWhiteListRouterTree: {
  iconSet: {
    list: {
      _method: "post";
      _func: (params: {
        skip?: unknown;
        take?: unknown;
        kw?: string | undefined;
        categoryId?: string | undefined;
        tags?: string[] | undefined;
        palette?: boolean | undefined;
      }, options?: {
        query?: Record<string, string>;
        headers?: Record<string, string>;
        signal?: AbortSignal;
        timeout?: number;
        skipRefreshToken?: boolean;
      }) => Promise<{
        skip: number;
        take: number;
        data: {
          samples: string[];
          _count: {
            icons: number;
          };
          tags: {
            name: string;
            type: "category" | "tag";
          }[];
          last_modified: Date | null;
          name: string;
          palette: boolean;
          prefix: string;
          sha: string;
          version: string | null;
        }[];
        total: number;
      }>;
    };
    listTags: {
      _method: "get";
      _func: (params: {
        type: "category" | "tag";
      }, options?: {
        query?: Record<string, string>;
        headers?: Record<string, string>;
        signal?: AbortSignal;
        timeout?: number;
        skipRefreshToken?: boolean;
      }) => Promise<{
        name: string;
        type: "category" | "tag";
      }[]>;
    };
  };
  icon: {
    list: {
      _method: "post";
      _func: (params: {
        skip?: unknown;
        take?: unknown;
        kw: string;
        iconSets?: string[] | undefined;
        categoryId?: string | null | undefined;
        tags?: string[] | undefined;
        palette?: boolean | undefined;
      }, options?: {
        query?: Record<string, string>;
        headers?: Record<string, string>;
        signal?: AbortSignal;
        timeout?: number;
        skipRefreshToken?: boolean;
      }) => Promise<{
        skip: number;
        take: number;
        data: Omit<{
          id: string;
          pid?: string;
          name: string;
          body: string;
          top: number;
          left: number;
          width: number;
          height: number;
          h_flip?: boolean;
          v_flip?: boolean;
          animate?: boolean;
          prefix: string;
        }, "body" | "pid">[];
        total: number;
      }>;
    };
    getIcons: {
      _method: "post";
      _func: (params: {
        icons: string[];
      }, options?: {
        query?: Record<string, string>;
        headers?: Record<string, string>;
        signal?: AbortSignal;
        timeout?: number;
        skipRefreshToken?: boolean;
      }) => Promise<{
        id: string;
        pid?: string;
        name: string;
        body: string;
        top: number;
        left: number;
        width: number;
        height: number;
        h_flip?: boolean;
        v_flip?: boolean;
        animate?: boolean;
        prefix: string;
      }[]>;
    };
  };
  iconifyLocal: {
    listIcon: {
      _method: "post";
      _func: (params: {
        skip?: unknown;
        take?: unknown;
      }, options?: {
        query?: Record<string, string>;
        headers?: Record<string, string>;
        signal?: AbortSignal;
        timeout?: number;
        skipRefreshToken?: boolean;
      }) => Promise<{
        skip: number;
        take: number;
        total: number;
        data: {
          left: number;
          top: number;
          width: number;
          height: number;
          name: string;
          prefix: string;
          sign: string;
          fileName: string;
          filePath: string;
          animate: boolean;
        }[];
      }>;
    };
    appendIcon: {
      _method: "post";
      _func: (params: {
        sign: string;
        body: string;
        top: number;
        left: number;
        width: number;
        height: number;
      }, options?: {
        query?: Record<string, string>;
        headers?: Record<string, string>;
        signal?: AbortSignal;
        timeout?: number;
        skipRefreshToken?: boolean;
      }) => Promise<{
        filePath: string;
      }>;
    };
    reactCompoment: {
      _method: "post";
      _func: (params: {
        sign: string;
        body: string;
        top: number;
        left: number;
        width: number;
        height: number;
      }, options?: {
        query?: Record<string, string>;
        headers?: Record<string, string>;
        signal?: AbortSignal;
        timeout?: number;
        skipRefreshToken?: boolean;
      }) => Promise<{
        componentName: string;
        filePath: string;
        code: string;
      }>;
    };
    listLocalIconInfo: {
      _method: "post";
      _func: (params: {
        filePaths: string[];
      }, options?: {
        query?: Record<string, string>;
        headers?: Record<string, string>;
        signal?: AbortSignal;
        timeout?: number;
        skipRefreshToken?: boolean;
      }) => Promise<{
        left: number;
        top: number;
        width: number;
        height: number;
        content: string;
        body: string;
        id: string;
        filePath: string;
        prefix: string;
        name: string;
        animate: boolean;
      }[]>;
    };
  };
};
type AppRouter = ReplaceSpecificLeaf<typeof mainWhiteListRouterTree>;
export type { AppRouter };