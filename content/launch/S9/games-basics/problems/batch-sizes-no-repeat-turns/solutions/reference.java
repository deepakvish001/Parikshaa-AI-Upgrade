import java.io.*;
import java.util.*;

public class Main {
    // queries[i] is {n, last}. Return the answer for each query.
    static int[] bestBatch(int[] sizes, int[][] queries) {
        int[] order = sizes.clone();
        Arrays.sort(order);
        int top = 0;
        for (int[] query : queries) top = Math.max(top, query[0]);
        int[] one = new int[top + 1];
        int[] two = new int[top + 1];
        for (int x = 1; x <= top; x++) {
            for (int s : order) {
                if (s > x) break;
                int y = x - s;
                if (one[y] == 0 || (one[y] == s && two[y] == 0)) {
                    if (one[x] == 0) one[x] = s;
                    else { two[x] = s; break; }
                }
            }
        }
        int[] answer = new int[queries.length];
        for (int i = 0; i < queries.length; i++) {
            int n = queries[i][0];
            int pick = one[n] != queries[i][1] ? one[n] : two[n];
            answer[i] = pick > 0 ? pick : -1;  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int q = in.nextInt();
        int[] sizes = new int[m];
        for (int i = 0; i < m; i++) sizes[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int i = 0; i < q; i++) {
            queries[i][0] = in.nextInt();
            queries[i][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : bestBatch(sizes, queries)) out.append(x).append('\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
