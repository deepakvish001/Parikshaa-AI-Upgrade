import java.io.*;
import java.util.*;

public class Main {
    // queries[k] = {l, r}, 1-based. Return a string of 'O' and 'E'.
    static String lastTokenParity(int[] a, int[][] queries) {
        int[] odd = new int[a.length + 1];
        for (int i = 0; i < a.length; i++) {
            odd[i + 1] = (odd[i] + a[i]) % 2;  // viz: add
        }
        StringBuilder out = new StringBuilder();
        for (int[] w : queries) out.append(odd[w[1]] != odd[w[0] - 1] ? 'O' : 'E');
        return out.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int k = 0; k < q; k++) {
            queries[k][0] = in.nextInt();
            queries[k][1] = in.nextInt();
        }
        System.out.println(lastTokenParity(a, queries));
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
