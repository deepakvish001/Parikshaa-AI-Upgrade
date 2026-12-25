import java.io.*;
import java.util.*;

public class Main {
    static int hcf(int a, int b) {
        while (b != 0) {
            int t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    // p[i] is given for i = 1..n. Return one answer for each k in ks.
    static int[] swapsNeeded(int n, int[] p, long[] ks) {
        boolean[] done = new boolean[n + 1];
        int[] countOf = new int[n + 1];
        for (int start = 1; start <= n; start++) {
            if (done[start]) continue;
            int length = 0;
            for (int at = start; !done[at]; at = p[at]) {
                done[at] = true;
                length++;  // viz: walk
            }
            countOf[length]++;
        }
        int[] lengths = new int[n];
        int m = 0;
        for (int x = 1; x <= n; x++)
            if (countOf[x] > 0) lengths[m++] = x;
        int[] answer = new int[ks.length];
        for (int j = 0; j < ks.length; j++) {
            int rings = 0;
            for (int i = 0; i < m; i++) rings += countOf[lengths[i]] * hcf(lengths[i], (int) (ks[j] % lengths[i]));
            answer[j] = n - rings;  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] p = new int[n + 1];
        long[] ks = new long[q];
        for (int i = 1; i <= n; i++) p[i] = in.nextInt();
        for (int j = 0; j < q; j++) ks[j] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (int x : swapsNeeded(n, p, ks)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
