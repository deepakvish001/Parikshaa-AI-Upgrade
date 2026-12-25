import java.io.*;
import java.util.*;

public class Main {
    // p and c are 1-indexed. Return the nights modulo 1000000007.
    static long sameLook(int n, int[] p, int[] c) {
        int[] small = new int[n + 1];
        int[] best = new int[n + 1];
        for (int d = 2; d <= n; d++)
            if (small[d] == 0)
                for (int m = d; m <= n; m += d)
                    if (small[m] == 0) small[m] = d;
        boolean[] seen = new boolean[n + 1];
        int[] word = new int[n];
        int[] fail = new int[n];
        for (int start = 1; start <= n; start++) {
            if (seen[start]) continue;
            int len = 0;
            for (int at = start; !seen[at]; at = p[at]) {
                seen[at] = true;
                word[len++] = c[at];  // viz: walk
            }
            int k = 0;
            fail[0] = 0;
            for (int i = 1; i < len; i++) {
                while (k > 0 && word[i] != word[k]) k = fail[k - 1];
                if (word[i] == word[k]) k++;
                fail[i] = k;
            }
            int period = len - fail[len - 1];
            if (len % period != 0) period = len;
            while (period > 1) {
                int q = small[period], power = 1;
                while (period % q == 0) {
                    period /= q;
                    power *= q;
                }
                best[q] = Math.max(best[q], power);
            }
        }
        long answer = 1;
        for (int value : best) answer = answer * Math.max(value, 1) % 1000000007L;
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n + 1];
        int[] c = new int[n + 1];
        for (int i = 1; i <= n; i++) p[i] = in.nextInt();
        for (int i = 1; i <= n; i++) c[i] = in.nextInt();
        System.out.println(sameLook(n, p, c));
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
