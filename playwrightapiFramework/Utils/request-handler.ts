import type { APIRequestContext } from '@playwright/test';

export class RequestHandler {
    private request: APIRequestContext
    private baseUrl: string;
    private apiPath: string = '';
    private queryParams: object = {};
    private apiHeaders: Record<string, string> = {};
    private apbody: object = {};
    constructor(request: APIRequestContext, baseUrl: string = 'https://conduit-api.bondaracademy.com/api') {
        this.request = request;
        this.baseUrl = baseUrl;

    }
    url(url: string) {
        this.baseUrl = url;
        return this
    }

    path(path: string) {
        this.apiPath = path;
        return this
    }

    params(params: Object) {
        this.queryParams = params;
        return this

    }

    headers(headers: Record<string, string>) {
        this.apiHeaders = headers;
        return this

    }

    body(body: Object) {
        this.apbody = body;
        return this

    }

    async getrequest(expectedStatusCode: number = 200) {
        const url = this.getUrl();
        const response = await this.request.get(url.toString(), {
            headers: this.apiHeaders
        });

        const responseText = await response.text();
        let responseJson: unknown;

        try {
            responseJson = JSON.parse(responseText);
        } catch {
            throw new Error(
                `Expected JSON response from ${url.toString()} (status ${response.status()}), but received:\n${responseText.slice(0, 300)}`
            );
        }
        console.log(expectedStatusCode)
        if (response.status() !== expectedStatusCode) {
            throw new Error(
                `Expected status code ${expectedStatusCode}, but got ${response.status()}. Response: ${JSON.stringify(responseJson)}`
            );
        }

        return responseJson;
    }

    private getUrl(): URL {
        const normalizedBase = this.baseUrl.endsWith('/') ? this.baseUrl : `${this.baseUrl}/`;
        const normalizedPath = this.apiPath.startsWith('/') ? this.apiPath.slice(1) : this.apiPath;
        const url = new URL(normalizedPath, normalizedBase);

        Object.entries(this.queryParams).forEach(([key, value]) => {
            url.searchParams.append(key, String(value));
        });

        return url;
    }

}