import java.io.*;
import java.util.*;

public class Main {
    // Every code has k characters. Return the number of pairs one slip apart.
    static long slipPairs(int n, int k, String[] codes) {
        HashMap<String, Integer> same = new HashMap<>(), hidden = new HashMap<>();
        long total = 0;
        for (String code : codes) {
            int equal = same.getOrDefault(code, 0);
            char[] c = code.toCharArray();
            for (int p = 0; p < k; p++) {
                char keep = c[p];
                c[p] = '*';
                String key = new String(c);
                c[p] = keep;
                int seen = hidden.getOrDefault(key, 0);
                total += seen - equal;  // viz: hide
                hidden.put(key, seen + 1);
            }
            for (int p = 0; p + 1 < k; p++) {
                if (c[p] == c[p + 1]) continue;
                char keep = c[p];
                c[p] = c[p + 1];
                c[p + 1] = keep;
                total += same.getOrDefault(new String(c), 0);
                c[p + 1] = c[p];
                c[p] = keep;
            }
            same.put(code, equal + 1);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        String[] codes = new String[n];
        for (int i = 0; i < n; i++) codes[i] = in.next();
        System.out.println(slipPairs(n, k, codes));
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
