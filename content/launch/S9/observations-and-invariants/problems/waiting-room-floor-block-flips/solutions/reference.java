import java.io.*;
import java.util.*;

public class Main {
    // change i turns over the tile (r[i], c[i]). Return a string of 'Y' and 'N', one a change.
    static String cleanableAfter(int h, int w, int[] r, int[] c) {
        int[] row = new int[h + 1];
        int[] col = new int[w + 1];
        int odd = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < r.length; i++) {
            row[r[i]] ^= 1;
            odd += row[r[i]] == 1 ? 1 : -1;
            col[c[i]] ^= 1;
            odd += col[c[i]] == 1 ? 1 : -1;
            out.append(odd == 0 ? 'Y' : 'N');  // viz: mark
        }
        return out.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int h = in.nextInt();
        int w = in.nextInt();
        int q = in.nextInt();
        int[] r = new int[q];
        int[] c = new int[q];
        for (int i = 0; i < q; i++) {
            r[i] = in.nextInt();
            c[i] = in.nextInt();
        }
        System.out.println(cleanableAfter(h, w, r, c));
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
