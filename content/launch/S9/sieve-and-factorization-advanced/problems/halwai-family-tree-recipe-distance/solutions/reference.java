import java.io.*;
import java.util.*;

public class Main {
    // a[i], b[i] are the two recipes of pair i. Return q step counts.
    static int[] treeDistance(int q, int[] a, int[] b) {
        int top = 1000000;
        int[] spf = new int[top + 1];
        for (int p = 2; p <= top; p++) {
            if (spf[p] != 0) continue;
            for (int m = p; m <= top; m += p) {
                if (spf[m] == 0) spf[m] = p;
            }
        }
        int[] answers = new int[q];
        int[] first = new int[32];
        int[] second = new int[32];
        for (int i = 0; i < q; i++) {
            int n = 0, m = 0, same = 0;
            for (int x = a[i]; x > 1; x /= spf[x]) first[n++] = spf[x];
            for (int x = b[i]; x > 1; x /= spf[x]) second[m++] = spf[x];
            while (same < n && same < m && first[n - 1 - same] == second[m - 1 - same]) {
                same++;  // viz: share
            }
            answers[i] = n + m - 2 * same;  // viz: pair
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] a = new int[q];
        int[] b = new int[q];
        for (int i = 0; i < q; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int steps : treeDistance(q, a, b)) out.append(steps).append('\n');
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
