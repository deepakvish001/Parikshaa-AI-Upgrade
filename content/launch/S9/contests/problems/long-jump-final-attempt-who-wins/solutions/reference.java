import java.io.*;
import java.util.*;

public class Main {
    // Arrays are 0-based: athlete i has bib i + 1. Return the bibs that can still win, in order.
    static List<Integer> canStillWin(int n, int[] b, int[] c, int[] m) {
        int lead = 0;
        for (int i = 1; i < n; i++)
            if (b[i] > b[lead] || (b[i] == b[lead] && c[i] > c[lead])) lead = i;
        List<Integer> found = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            int first = b[i], second = Math.max(c[i], m[i]);
            if (m[i] >= b[i]) {
                first = m[i];
                second = b[i];
            }
            int diff = first != b[lead] ? first - b[lead] : second - c[lead];
            if (i == lead || diff > 0 || (diff == 0 && i < lead))  // viz: check
                found.add(i + 1);
        }
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] b = new int[n];
        int[] c = new int[n];
        int[] m = new int[n];
        for (int i = 0; i < n; i++) {
            b[i] = in.nextInt();
            c[i] = in.nextInt();
            m[i] = in.nextInt();
        }
        List<Integer> found = canStillWin(n, b, c, m);
        StringBuilder text = new StringBuilder();
        text.append(found.size()).append('\n');
        for (int i = 0; i < found.size(); i++) text.append(found.get(i)).append(i + 1 < found.size() ? ' ' : '\n');
        System.out.print(text);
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
